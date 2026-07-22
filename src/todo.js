

export class Todo{

    constructor(title,description,dueDate,priorty){
        this.title=title;
        this.description=description;
        this.dueDate=dueDate;
        this.priorty=priorty;
        this.completed= false;
    }
   toggleComplete() {
  this.completed = !this.completed;
}
    editTitle(title){
        this.title=title;
    }
     editDescription(description){
        this.description=description;
    }
       editDueDate(dueDate){
        this.dueDate=dueDate;
    }
       editPriorty(priorty){
        this.priorty=priorty;
    }
}