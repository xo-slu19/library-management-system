
import React, {
  createContext,
  useReducer,
  useEffect
} from "react";

export const ReadingListContext = createContext();

const initialState = () => {
  try {
    const savedList = localStorage.getItem("readingList");
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error("Failed to load reading list:", error);
    return [];
  }
};

const readingListReducer = (state, action) => {
  switch (action.type) {
    case "ADD_BOOK":
      if (state.some((book) => book.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];

    case "REMOVE_BOOK":
      return state.filter(
        (book) => book.id !== action.payload
      );

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
};

export const ReadingListProvider = ({ children }) => {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(readingList)
    );
  }, [readingList]);

  return (
    <ReadingListContext.Provider
      value={{ readingList, dispatch }}
    >
      {children}
    </ReadingListContext.Provider>
  );
};
