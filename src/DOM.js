export class DomManipulater{
    constructor(app){
        this.app = app;
        this.listProjects = document.getElementById(`list-projects`);
        this.activeProjectIndex = 0;
        this.activeTodoIndex =0;
    }
    /////////////////////////////////////////////////////////////////////////
    sideBarProjects(){
        this.listProjects.innerHTML="";
        for(let i= 0; i<this.app.projects.length;i++){
            const projectsName = document.createElement(`li`);
            const projectSvg = document.createElement(`span`);
            projectSvg.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"  width="18" height="18">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
            </svg>
`
            const deleteSvg = document.createElement(`span`)
            deleteSvg.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6" width="18" height="18">
            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
            `
            const listContent = document.createElement(`span`)
            listContent.textContent= this.capitalize( this.app.projects[i].name)
            // listContent.textContent.toWellFormed()
            // projectsName.textContent =;
            projectsName.addEventListener(`click`,()=>{
                this.activeProjectIndex=i;
                this.todoRender();
                this.sideBarProjects();
                const todoInfo = document.getElementById(`todo-info`);
                todoInfo.innerHTML = "";
                
            })
            
            if(i===this.activeProjectIndex){
            projectsName.className='active-project'
            }
            else{
                projectsName.removeAttribute("class")
            }
        
            deleteSvg.addEventListener(`click`,(event)=>{
    event.stopPropagation();
    this.app.deleteProject(i);
    this.activeProjectIndex=0;
    this.todoRender();
    this.sideBarProjects()
})

this.listProjects.appendChild(projectsName);

projectSvg.appendChild(listContent)
projectsName.appendChild(projectSvg)
 projectsName.appendChild(deleteSvg)
           
        }
    }
    //////////////////////////////////////////////////////////////////////////
    todoRender(){
        const activeProject = this.app.projects[this.activeProjectIndex];
        const projectTitle = document.getElementById(`project-title`);
        const todoList = document.getElementById(`todo-list`);
        projectTitle.textContent= this.capitalize( activeProject.name);
        todoList.innerHTML = "";
        for(let i =0; i<activeProject.todos.length;i++){
            const todoName = document.createElement(`li`);
            const lable = document.createElement(`label`)
            const checkBox = document.createElement(`input`);
            checkBox.checked = activeProject.todos[i].completed
            checkBox.addEventListener(`click`,(event)=>{
                 event.stopPropagation();
                this.app.toggleTodo(activeProject.todos[i])
                this.todoRender();
            })
            const priorty =document.createElement(`span`)
        priorty.className = this.checkPriorty(activeProject.todos[i].priorty);
           priorty.textContent = activeProject.todos[i].priorty;
            const dueDate = document.createElement(`span`);
            const deleteSvg = document.createElement(`span`)
            deleteSvg.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6" width="18" height="18">
  <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
</svg>
`
deleteSvg.addEventListener(`click`,(event)=>{
     event.stopPropagation();
    const todoIndex = i
    this.app.deleteTodo(todoIndex,activeProject);
    this.activeTodoIndex = 0;
    this.todoRender();
})
todoName.addEventListener(`click`,()=>{
    this.activeTodoIndex=i;
    this.todoInfoRender()
})
        
            checkBox.setAttribute(`type`,`checkbox`);
            lable.textContent = this.capitalize(activeProject.todos[i].title);
            
            dueDate.textContent = activeProject.todos[i].dueDate;
            todoList.appendChild(todoName);
            todoName.appendChild(checkBox)
            todoName.appendChild(lable)
            todoName.appendChild(dueDate);
            todoName.appendChild(priorty)
            todoName.appendChild(deleteSvg);

        }
    
        
        
    }
    todoInfoRender(){
        const activeTodo = this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex]
        
        const todoInfo= document.getElementById(`todo-info`)
        todoInfo.innerHTML = ""
        // const detailHead = document.querySelector(`.detail-head`);
        const todoName = document.createElement(`li`);
        const todoDescription = document.createElement(`li`)
        const todoDueDate = document.createElement(`li`)
        const todoPriorty = document.createElement(`li`)
        const editButton = document.createElement(`button`)
        editButton.className = `edit-btn`
        editButton.textContent=`Edit`;
        // detailHead.textContent = this.capitalize(activeTodo.title)
        todoName.textContent=this.capitalize(activeTodo.title);
        todoDescription.textContent = activeTodo.description;
        todoDueDate.textContent=activeTodo.dueDate;
        todoPriorty.textContent = activeTodo.priorty
        todoPriorty.className = this.checkPriorty(activeTodo.priorty);

        todoInfo.appendChild(todoName)
        todoInfo.appendChild(todoDescription)
        todoInfo.appendChild(todoDueDate)
        todoInfo.appendChild(todoPriorty)
        todoInfo.appendChild(editButton)
///////////////////////////////////////////////////////////////////////////////////////////////
const addProjectForm = document.querySelector(`.project-input`);
       const addTodoForm = document.querySelector(`.todo-input`);
const editTodoForm = document.querySelector(`.edit-input`);
const editTodoTitle= document.getElementById(`edit-title`)
const editTodoDescription = document.getElementById(`edit-description`)
const editTodoDueDate =document.getElementById(`edit-duedate`);
const editTodoPriorty = document.getElementById(`edit-priorty`);
        editButton.addEventListener(`click`,()=>{
            editTodoForm.removeAttribute(`hidden`);
                addTodoForm.hidden=true;
addProjectForm.hidden=true
        editTodoTitle.value= activeTodo.title;
        editTodoDescription.value = activeTodo.description
        editTodoDueDate.value =activeTodo.dueDate;
        editTodoPriorty.value=activeTodo.priorty;

        })

    }
    //////////////////////////////////////////////////////////////////
    addEventHandler(){
       const addProject = document.getElementById(`add-project-btn`);
       const addTodo = document.getElementById(`add-todo-btn`);
       const addProjectForm = document.querySelector(`.project-input`);
       const addTodoForm = document.querySelector(`.todo-input`);
       addProject.addEventListener(`click`,()=>{
        
        addProjectForm.removeAttribute(`hidden`);
        addTodoForm.hidden=true;
        editTodoForm.hidden = true;
       })
        addTodo.addEventListener(`click`,()=>{
      
        addTodoForm.removeAttribute(`hidden`);
        editTodoForm.hidden = true;  
        addProjectForm.hidden=true
       })
       addProjectForm.addEventListener(`submit`,(event)=>{
        event.preventDefault();

        const data = new FormData(addProjectForm);
         
        const name = data.get(`name`);
        
        const projectInstance=this.app.createProject(name);
        this.app.addProject(projectInstance);
        this.sideBarProjects();
        addProjectForm.hidden=true;
        addProjectForm.reset();
       })
       addTodoForm.addEventListener(`submit`,(event)=>{
        event.preventDefault();
        const data = new FormData(addTodoForm);

        const title= data.get(`title`);
        const description = data.get(`description`);
        const dueDate = data.get(`date`);
        const priorty = data.get(`priorty`);

        this.app.createTodo(this.app.projects[this.activeProjectIndex],title,description,dueDate,priorty)
        this.todoRender();
        addTodoForm.hidden=true;
        addTodoForm.reset();
       })
//////////////////////////////////////////////////////////////////////////////////
const editTodoForm = document.querySelector(`.edit-input`);
editTodoForm.addEventListener(`submit`,(event)=>{
    event.preventDefault();
    const activeTodo = this.app.projects[this.activeProjectIndex].todos[this.activeTodoIndex]

    const data = new FormData(editTodoForm)
    const title = data.get(`title`)
    const description = data.get(`description`)
    const dueDate = data.get(`date`)
    const priorty = data.get(`priorty`)

    this.app.editTodoData(activeTodo,title,description,dueDate,priorty)
    this.todoRender();
    this.todoInfoRender();
    editTodoForm.reset()
    editTodoForm.hidden = true
})

    }
    ///////////////////////////////////////////////////////////////////////
  capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}
checkPriorty(priorty){
    if(priorty==="low"){
        return `priorty-low`;
    }else if(priorty==="medium"){
        return `priorty-medium`
    }else{
        return `priorty-high`
    }
}
}