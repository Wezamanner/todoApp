

export class Project{
    
    constructor(name){
        this.name = name;
        this.todos =[];
    }
  editProjectName(newName){
        this.name = newName
    }
    addTodo(todos){
        this.todos.push(todos);
    }
    removeTodo(index){
        this.todos.splice(index,1);
    }
}

