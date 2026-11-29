
import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
} from "react";

// Create the Reading List Context
const ReadingListContext = createContext();

// Initial state restored from localStorage
const getInitialState = () => {
  try {
    const savedList = localStorage.getItem("readingList");
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error("Error loading reading list:", error);
    return [];
  }
};

// Reducer to handle reading list actions
const readingListReducer = (state, action) => {
  switch (action.type) {
    case "ADD_BOOK": {
      const book = action.payload;

      const alreadyExists = state.some(
        (item) => item.id === book.id
      );

      if (alreadyExists) {
        return state;
      }

      return [...state, book];
    }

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

// Reading List Provider
export const ReadingListProvider = ({ children }) => {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialState
  );

  // Save reading list whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "readingList",
      JSON.stringify(readingList)
    );
  }, [readingList]);

  // Action functions
  const addBook = (book) => {
    dispatch({
      type: "ADD_BOOK",
      payload: book,
    });
  };

  const removeBook = (bookId) => {
    dispatch({
      type: "REMOVE_BOOK",
      payload: bookId,
    });
  };

  const clearList = () => {
    dispatch({
      type: "CLEAR_LIST",
    });
  };

  const value = useMemo(
    () => ({
      readingList,
      readingListCount: readingList.length,
      addBook,
      removeBook,
      clearList,
    }),
    [readingList]
  );

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
};

// Custom hook for accessing the reading list
export const useReadingList = () => {
  const context = useContext(ReadingListContext);

  if (!context) {
    throw new Error(
      "useReadingList must be used within ReadingListProvider"
    );
  }

  return context;
};
