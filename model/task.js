const fileSystem = require('fs');
const path = require('path');

const fileLocation = path.join(__dirname, '../data/tasks.json');

class Task {

    constructor(title, description, teamMembers, assignmentDate, completionDate = "") {
        this.id = require('crypto').randomUUID();
        this.title = title;
        this.description = description;
        this.teamMembers = teamMembers;
        this.assignmentDate = assignmentDate;
        this.completionDate = completionDate;
    }

    // Save Task
    saveData(callback) {

        fileSystem.readFile(fileLocation, 'utf8', (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            const taskArray = JSON.parse(fileContent);

            // Check duplicate title
            const existingTask = taskArray.find(
                task => task.title.toLowerCase() === this.title.toLowerCase()
            );

            if (existingTask) {
                console.log('Error: Task title already exists!');
                return callback(new Error('Duplicate Task Title'));
            }

            taskArray.push(this);

            fileSystem.writeFile(
                fileLocation,
                JSON.stringify(taskArray, null, 2),
                (err) => {
                    if (err) {
                        return callback(err);
                    }
                    console.log("Task Added Successfully!");
                    console.log(taskArray);
                    callback(null);
                }
            );
        });
    }

    // Fetch All Tasks
    static fetchData(callback) {

        fileSystem.readFile(fileLocation, 'utf8', (err, fileContent) => {

            if (err) {
                return callback([]);
            }

            const taskArray = JSON.parse(fileContent);

            callback(taskArray);
        });
    }

    // Edit Task
    static editData(id, updatedData, callback) {

        fileSystem.readFile(fileLocation, 'utf8', (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            const taskArray = JSON.parse(fileContent);

            const index = taskArray.findIndex(
                task => task.id === id
            );

            if (index === -1) {
                return callback(new Error('Task not found'));
            }

            taskArray[index].description = updatedData.description;
            taskArray[index].teamMembers = updatedData.teamMembers;
            taskArray[index].completionDate = updatedData.completionDate;

            fileSystem.writeFile(
                fileLocation,
                JSON.stringify(taskArray, null, 2),
                (err) => {
                    if (err) {
                        return callback(err);
                    }
                    console.log("Task Updated Successfully!");
                    console.log(taskArray);
                    callback(null);
                }
            );
        });
    }

    // Delete Task
    static deleteData(id, callback) {

        fileSystem.readFile(fileLocation, 'utf8', (err, fileContent) => {

            if (err) {
                return callback(err);
            }

            const taskArray = JSON.parse(fileContent);

            const updatedArray = taskArray.filter(
                task => task.id !== id
            );

            if (taskArray.length === updatedArray.length) {
                return callback(new Error('Task not found'));
            }

            fileSystem.writeFile(
                fileLocation,
                JSON.stringify(updatedArray, null, 2),
                (err) => {
                    if (err) {
                        return callback(err);
                    }
                    console.log("ATask Deleted Successfully!");
                    console.log(updatedArray);
                    callback(null);
                }
            );
        });
    }
}

module.exports = Task;