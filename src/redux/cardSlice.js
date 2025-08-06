import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const url =
  "https://frontend2-afaca-default-rtdb.asia-southeast1.firebasedatabase.app/meet.json";

const cardSlice = createSlice({
  name: "card",
  initialState: {
    meetings: [],
    loading: false,
  },
  reducers: {
    setMeetings(state, action) {
      state.meetings = action.payload;
    },
    addMeetingLocal(state, action) {
      state.meetings.push(action.payload);
    },
    toggleMeetingImportant(state, action) {
      const { id } = action.payload;
      const meeting = state.meetings.find((m) => m.id === id);
      if (meeting) {
        meeting.imp = meeting.imp === "yes" ? "no" : "yes";
      }
    },
  },
});

export const fetchMeetings = () => async (dispatch) => {
  dispatch(setLoading(true));
  const res = await axios.get(url);
  const data = res.data;
  const meetings = [];
  for (let id in data) {
    meetings.push({ id, ...data[id] });
  }
  dispatch(setMeetings(meetings));
  dispatch(setLoading(false));
};

export const toggleImportant = (id, currentStatus) => async (dispatch) => {
  await axios.patch(
    `https://frontend2-afaca-default-rtdb.asia-southeast1.firebasedatabase.app/meet/${id}.json`,
    {
      imp: currentStatus === "yes" ? "no" : "yes",
    }
  );
  dispatch(toggleMeetingImportant({ id }));
};

export const { setMeetings, addMeetingLocal, toggleMeetingImportant } =
  cardSlice.actions;
export const setLoading = (loading) => ({
  type: "card/setLoading",
  payload: loading,
});
export default cardSlice.reducer;
