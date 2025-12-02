const user = {
  username: "deepanshi",
  city: "noida",
  welcomemessage : function(){
    console.log(`Hello ${this.username}, Welcome againn`)
    console.log(this)
  }
}

user.welcomemessage();


const month = 5;

switch(month){
    case 1:
        console.log("january");
        break;
    case 2:
        console.log("february");
        break;
    case 3:
        console.log("march");
        break;
    case 4:
        console.log("april");
        break;

}