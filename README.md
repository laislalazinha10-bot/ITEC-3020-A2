# ITEC 3020 — Assignment 2: Student Study Planner

## 1. Group Members

- **Name:** *(Add full name)* — **Student Number:** *(Add student number)*
- **Name:** *(Add full name)* — **Student Number:** *(Add student number)*

## 2. Selected Theme & Design Explanation

**Selected Theme:** Student Study Planner

### Overall Style & Colour Palette
The design uses a clean, warm academic aesthetic with generous spacing, `Georgia` serif headings paired with readable system sans-serif body text, and clear separation between the three task columns.

- **Page Background:** Warm cream (`#fff8ee`)
- **Columns & Header Background:** Soft beige (`#f5ebdd`)
- **Task Cards & Form Container:** White (`#ffffff`) with subtle drop shadows
- **Primary Accent & Footer:** Deep burgundy (`#7b2525`, hover `#5a1919`)
- **Column Top Borders & Count Badges:**
  - **To Do:** Slate blue (`#3b5d7a`)
  - **In Progress:** Warm amber (`#b06e1a`)
  - **Done:** Forest green (`#2f6e44`)
- **Delete Button:** Soft red (`#fbeaea` background, `#9e2424` text)

## 3. Implemented Features, Testing & CDN Resources

### Implemented Features
- **Three Fixed Columns:** To Do, In Progress, and Done, each showing its current task count alongside a live Total Tasks counter.
- **Add Task:** Simple form with a required Task Title field, an optional Description field, and an Add Task button. New tasks appear in To Do.
- **Edit Task Title:** Clicking Edit opens an inline input with Save and Cancel buttons.
- **Move Tasks:** Tasks can be moved between columns using either drag-and-drop or the dropdown menu on each card.
- **Delete Task:** Removes the task immediately and updates both the column count and total task count.
- **Data Persistence:** Tasks are saved to `localStorage` automatically and restored after refreshing or reopening the page.
- **Responsive Design:** Media queries at `820px` and `560px` stack the columns and form controls cleanly on narrow/mobile screens with no horizontal overflow.

### How to Open and Test
1. Extract the zip archive into a folder.
2. Open `index.html` directly in any web browser (no installation or local server needed).
3. Add a new task (with and without a description) and confirm it appears in **To Do** and updates the counts.
4. Click **Edit** on a card, change the title, and test **Save** and **Cancel**.
5. Move a task to **In Progress** and **Done** using the dropdown or drag-and-drop, and confirm the column counts change while the total stays the same.
6. Click **Delete** on a task and confirm both its column count and the total decrease.
7. Refresh the page and verify all changes persist from `localStorage`.
8. Resize the browser window to a narrow/mobile width to confirm the columns stack vertically without horizontal overflow.

### CDN Resources Used
- React 18.3.1: `https://unpkg.com/react@18.3.1/umd/react.development.js`
- ReactDOM 18.3.1: `https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js`
