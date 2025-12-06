const inquirer = require('inquirer');
const consola = require("consola");

enum MessageVariant {
  Success = "success",
  Error = "error",
  Info = "info"
}

class Message {
  private content: string;

  constructor(content: string) {
    this.content = content;
  }

  public show(): void {
    console.log(this.content);
  }

  public capitalize(): void {
    this.content = 
      this.content.charAt(0).toUpperCase() + 
      this.content.slice(1).toLowerCase();
  }

  public toUpperCase(): void {
    this.content = this.content.toUpperCase();
  }

  public toLowerCase(): void {
    this.content = this.content.toLowerCase();
  }

  public static showColorized(variant: MessageVariant, text: string): void {
    switch (variant) {
      case MessageVariant.Success:
        consola.success(text);
        break;
      case MessageVariant.Error:
        consola.error(text);
        break;
      case MessageVariant.Info:
        consola.info(text);
        break;
    }
  }
}

type User = {
  name: string;
  age: number
}

class UserData {
  data: User[] = [];

  showAll(): void {
    Message.showColorized(MessageVariant.Info, "Users data");

    if(this.data.length === 0){
      console.log("No data...");
    }
    console.table(this.data);
  }

  public add(user: User): void{
    const {name, age} = user;

    if(typeof name === 'string' && name.length > 0 && typeof age === 'number' && age > 0){
      this.data.push({name, age});
      Message.showColorized(MessageVariant.Success, "User has been successfully added!")
    }else{
      Message.showColorized(MessageVariant.Error, "Something goes wrong")
    }
  }

  remove(name: string): void{ 
    const findName = this.data.findIndex((user) => user.name === name);

    if(findName !== -1){
      this.data.splice(findName, 1);
      Message.showColorized(MessageVariant.Success, "User deleted!");
    }else{
      Message.showColorized(MessageVariant.Error, "User not found....");
    }
  }
}

const users = new UserData();

enum Action {
  List = "list",
  Add = "add",
  Remove = "remove",
  Quit = "quit"
}

type InquirerAnswers = {
  action: Action;
};

const startApp = () => {
  inquirer.prompt([{
    name: 'action',
    type: 'input',
    message: 'How can I help you?',
  }]).then(async (answers: { action: 'list' | 'add' | 'remove' | 'quit' }) => {
    console.log("Chosen action: " + answers.action);
    startApp();
    if (answers.action === "quit")
      return;
  });
}

startApp();