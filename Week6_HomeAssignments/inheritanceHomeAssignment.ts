class WebComponent{
    Selector:string 

    constructor(selector:string){
        this.Selector=selector 
    }

  click(){
        console.log(`Simulating a click on ${this.Selector}`)
    }
   focus(){
        console.log(`Focusing on the component ${this.Selector}`)
    }
}


class Button extends WebComponent{ 
  click(){
        console.log(`The ${this.Selector} is clicked succesfully`)
    }
}
class TextInput extends WebComponent{
    value:string="" // Need to be initialized to avoid Strictproperty initialization error

     EnterText(text:string){
        this.value=text
        console.log(`Entering text ${this.value} into ${this.Selector}`)
    }
}

function testComponent(){
    let obj1= new Button("#Login button")
    obj1.click()
    obj1.focus()
    let obj2=new TextInput("#username")
    obj2.EnterText("Venkatesh")
    obj2.focus()
}
testComponent()