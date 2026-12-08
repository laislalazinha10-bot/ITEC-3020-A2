ITEC 3020 — Assignment 2: Student Study Planner

Group info:
- Lais Guimaraes de Oliveira  - 221534839
- Guilherme de Almeida Mendes - 220308391

Theme and design:
Student Planner with three lists where the user can add their tasks (To Do | In Progress | Done). We used the colors burgundy, white, and beige for the system in general to keep it aligned with Assignment 1 of the same group. In the To Do column we used the color blue, in In Progress we used the color orange, in Done we used green.

Features:
- The student can add a task by displaying its Title and a description (optional).
- Each created task goes to the To Do column in card format, which can be edited (changing the name and the previously entered description), deleted, or moved to another column (through a drop-down menu within the same card or by dragging the card to another column).
- Each column displays the number of cards present, and at the top of the page, the user can see the total number of tasks within an bubble alert: "Total tasks: {number of total tasks}".
- Currently, we don't have a database implemented, so any tasks that are assigned will only be saved in the session the user is currently using.

How to test:
1. Open and extract the .zip file;
2. Open the index.html file directly into the browser;
3. Test the system by: 
    3.1 Add a task into the system. Expected result: The created card is added into the To Do column (first from left to right), the number of tasks in this column must increase by 1, and the total number os tasks must also increase by 1;
    3.2 Edit a task by clicking the edit button and changing the title and/or description of the card. Expected result: The card title/description must change from the original state to what was edited to;
    3.3 Delete a task by clicking the delete button. Expected result: The deleted card dissapears, the number on the column of that card and the total number of tasks must decrease by 1.
    3.4 Move task between column using both the drag and drop system and the top down menu. Expected result: The card must change from the former column to the new one and the column counts must change while the total count must remain the same.
    3.5 Refresh the tab. Expected result: the tasks reamin the same saved via localStorage.
    3.6 Resize the brower window. Expected result: The width of the system must be responsive to the size of the browser window - having the column stack on top of each other for mobile size view.

CDN resources used:
- React: https://unpkg.com/react@16.14.0/umd/react.development.js
- ReactDOM: https://unpkg.com/react-dom@16.14.0/umd/react-dom.development.js
