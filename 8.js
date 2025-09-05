const todoList = {
  tasks: [],
  addTask: function(task) {
    this.tasks.push(task);
    console.log(`Yangi vazifa qoshildi: "${task}"`);
  },
  removeTask: function(index) {
    if (index >= 0 && index < this.tasks.length) {
      const removed = this.tasks.splice(index, 1);
      console.log(`Ochirildi: "${removed[0]}"`);
    } else {
      console.log("Notogri indeks.");
    }
  },
  displayTasks: function() {
    if (this.tasks.length === 0) {
      console.log("Todo royxat bo‘sh.");
    } else {
      console.log("Todo royxat:");
      this.tasks.forEach((task, index) => {
        console.log(`${index}. ${task}`);
      });
    }
  }
};
todoList.addTask('Breakfast at 8:00 AM');
todoList.addTask('Meeting at 12:00 PM');
todoList.displayTasks();
todoList.removeTask(0);
todoList.displayTasks();
