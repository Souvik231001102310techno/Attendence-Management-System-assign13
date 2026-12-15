const STORAGE_KEY = "student-attendance-data";

// Load data
export const loadState = () => {

  try {

    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : undefined;

  } catch (error) {

    console.error("Error loading data:", error);

    return undefined;
  }
};

// Save data
export const saveState = (state) => {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );

  } catch (error) {

    console.error("Error saving data:", error);
  }
};