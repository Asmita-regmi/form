let fruits = ["apple","orange","mango"]

function add_fruits(new_fruit){
    fruit.push(new_fruit)
}
function display_fruits(){
    Document.write("<br><br>fruits:",fruits)
}
function add_fruit_async(new_fruit){
    setTimeout(add_fruit(new_fruit),[1000])
}
function display_fruit_async(){
    setTimeout(()=>{
        document.write("<br><br>fruits:",fruits)
    },[2000])
}
function add_fruit_promise(new_fruit){
    return new Promise (())
}