import "./style.css"
import { Todo } from "./todo"
import { Project } from "./project"
import { DomManipulater } from "./DOM";

export class TodoApp{

   constructor() {

        const fromStorage= saveProjects.retriveProject();

        if(!fromStorage|| fromStorage.length === 0){

            const defaultProject = new Project("Default");
    
            const sampleTodo = new Todo("study","..",null, "high"          
            );
            defaultProject.addTodo(sampleTodo);
            
            this.projects = [defaultProject];
            saveProjects.saveProject(this.projects);
        }
        else{
            this.projects = saveProjects.rehydrate(fromStorage);
        }
    }
createProject(name){
    const newProject =  new Project(name); 
    return newProject
}
addProject(project){
    this.projects.push(project);
     saveProjects.saveProject(this.projects)
}
deleteProject(index){
    if(this.projects.length<=1){
        alert(`One default project is needed`)
    }else{
    this.projects.splice(index,1);
     saveProjects.saveProject(this.projects)
    }
}
createTodo(project,title,description,dueDate,priorty){
    const newTodo = new Todo(title,description,dueDate,priorty);
    project.addTodo(newTodo)
     saveProjects.saveProject(this.projects)
    return newTodo;
}
toggleTodo(todo){
    todo.toggleComplete();
   saveProjects.saveProject(this.projects)
}
deleteTodo(index,project){
project.removeTodo(index)
  saveProjects.saveProject(this.projects)
}
editTodoData(todo,title,description,dueDate,priorty){
    todo.editTitle(title);
    todo.editDescription(description)
    todo.editDueDate(dueDate)
    todo.editPriorty(priorty)
     saveProjects.saveProject(this.projects)
}

}
class saveProjects{
static saveProject(project){
   const stringfyProject = JSON.stringify(project);
       localStorage.setItem("object",stringfyProject);
   }
static retriveProject(){
   const stringfyProject = localStorage.getItem("object")
   const parsedProject = JSON.parse( stringfyProject )
   return parsedProject;
}
static rehydrate(parsedProjects) {
    const rehydratedProjects = [];

    for (let i = 0; i < parsedProjects.length; i++) {
        const savedProject = parsedProjects[i];
        const hydratedProject = new Project(savedProject.name);

        for (let j = 0; j < savedProject.todos.length; j++) {
            const savedTodo = savedProject.todos[j];
            const hydratedTodo = new Todo(
                savedTodo.title,
                savedTodo.description,
                savedTodo.dueDate,
                savedTodo.priorty
            );
            hydratedTodo.completed = savedTodo.completed;

            hydratedProject.addTodo(hydratedTodo);
        }

        rehydratedProjects.push(hydratedProject);
    }

    return rehydratedProjects;
}
}

const app = new TodoApp();
const dom = new DomManipulater(app);

dom.addEventHandler();
dom.sideBarProjects();
dom.todoRender();