// //  let a = "HII"
// //  let b = 'HIII'
// //  let d = 10
// //  let st = 89;
// //  let c = `hii ${d} ${st} +> `
// //  console.log(a, " ", b,c)
// //  let f = true // 1
// //  let s = false // 0
// // //  big int
// // let sa = 10n
// // let ss = 10e10
// // let sd = 23.5895;
// // console.log(10/0)
// // console.log(-10/0)
// let  a;
// let c = null
// let ds = 49
// console.log(typeof ds)
// console.log(typeof null)
// let ob = {
//     name:"Satya",
//     class:"abc",
//     name:"shivay"
// }
// //  console.log(ob, ob.class)
//  console.log(Object.keys(ob))
//   console.log(Object.values(ob))
// let a = 4;
// a = {
//     name:"absd"
// }
//  let c = a;
//  c.name ="xyz"
//  console.log(c["name"])
//  c =79;

 // if(false undefined null "" 0 ) flase
//  console.log([]+[]);""
 // if([], {})=> true
//   let s =["ascasd", 43, 4242.90, {name:"satya"}, [], 10n]

//   console.log(s);


//   let d ={
//     first_name:"kdjsjfd"
//   }
//   d.first_name
//   d["last name"] = "aksbcjk";
//   delete d.first_name;
// console.log(""==0);
// console.log(""===0);
// console.log(true=="HII");
// console.log(true+5);
// console.log(false+9);
//  console.log(true+"HIII");
//  console.log(true+null);
//  console.log(typeof(undefined+true))
//  //console.log(Number.isNaN("HIIi"))
//  console.log("HII"*8)//
//  console.log("HII"+true);
// console.log("HII"+undefined);
// console.log("HII"+null);
// console.log(("HII"+null)-(true+4)+(null * undefined)+(null+23)+12.34);
//  console.log(0.2+0.1)

   
//
//   let s = 89;
//   let sc = String(s)
//   console.log(typeof sc );
//   let sa = "45";
//   let sn = Number(sa)
//   let sn2 = parseInt(sn)
// console.log(parent("dd21334"))
// console.log(parseFloat("345.545wsdfswf"))
// console.log(Number("345465df"))
//   console.log(Boolean(sc))
//   //Math
// console.log(Math.random()*10000);
// console.log(Math.round(4.6));
// console.log(Math.floor(4.5))
// console.log(Math.ceil(4.999));
// console.log(Math.sqrt(25));
// console.log(Math.pow(2, 3))
// console.log(4**6)
// console.log(Math.abs(-456))
// console.log( " otp",Math.floor(Math.random()*10000));
// console.log( Math.floor(345/2))
// console.log(Math.min(1,4,6,8,3,9,0));
// console.log(Math.max(3,2,5,67,87,0))
// console.log((2+4)*(5%89)-(3+2)*23)
// let sd = 0 || 6 && 7 || 0 && 9;
// let sd2 = 0 && 6
// console.log(sd , sd2)

//  let ds = sd>9? "Number":"not number"
//  let isuser = true;
//  let islogin = isuser? "login user":"not login"


//  if(isuser){
//     console.log("user login")
//  }
//  else{
//     console.log("user not loggin");
//  }
//  console.log(islogin);
//  console.log(ds);


//  let a1= "12345xyz"
//  let a2 = "xyz12345"
//  console.log(parseInt(a1));
//  console.log(parseInt(a2));
//  console.log(Number(""));
//  console.log(Number(a2));
//  console.log(Number.isFinite(59));
//  console.log(Number.isNaN("wkwndekwd"));
// let num = 0.1+0.2
// console.log(nu.toFixed(2))

// const as = 49;
// as = 48;
//  const ob = {
//     name:"satya"
//  }
//   ob.name = "abc"
//   console.log(ob);
//   console.log(Object.keys(ob));
//   console.log(Object.values(ob));
//   console.log(ob["name"]);
//   delete ob.name;

//    let arr = [2,"syd",true, 3.6, {name:"satya"}]

//  for(let i = 0; i<arr.length; i++){
//     if(arr[i]==key){
//         console.log("")

//     }
//     else if(true){

//     }

//     else{

//     }
//     console.log(arr[i]);
//  }

// let key = 89;
// let arr2 = [3,56,23,67,89,86];




//    console.log(arr);
//    console.log(arr.length);


//     let s = 3
//     let s2 = 4;
//     let s3 = 6;
//     if((s+s2>s3) && (s2+s3>s)&& (s3+s>s2)){
//         console.log("thisnis tra");

//     }else{
//            console.log("thisn is  not tra");
//     }


// 16-10-26 

// abc()
// function abc() {
//     console.log("HII")

// }
// abc()

// function fact(){
//     let num = 12;

// for(let i = 1; i <= num; i++){
//     if(num % i == 0){
//         console.log(i);
//     }
// }
// }
// fact()


// 21-10-26

//Way of sorting 

// let bubble = (a, b)=>{
//     console.log(a+b);
// }
// console.log(bubble(null,undefined));


// function sort(){
//     let arr =[3, 2, 5, 7, 9, 5];
//     //filter
//     let newArr = arr.filter((value)=> value>5)
//     console.log(newArr);
//     //some every
//     let iskey = arr.some((value)=> value>8)
//     let iskey2 = arr.every((value)=> value>7)
//     console.log(iskey);
//     arr.push(5, 7, 8, 9, 9, 0)
//     //push
//     //pop 
//     //delete
//     arr.pop()
//     //shift 
//     //unshift
//     arr.unshift(678)
//     arr.shift()

//     arr.sort((a,b)=>{
//         a-b //asc
//         b-a //dsc
//     })
// }


//GCR Q 

//Q16 -->Find All Elements Greater Than a Threshold

// function abc(){
//     let arr = [2, 8, 5, 10, 3];
//     let threshold = 5;
//     let result = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > threshold) {
//             result.push(arr[i]);
//         }
//     }
//     console.log(result);
// }

//Using Filter

// function abc(){
//     let arr = [2,8,5,10,3];
//     let newArr = arr.filter((value)=> value>5)
// }


// 23-10-26

// console.log(new Number("5")==typeof(new Number("5")));

//for of [array]

// function abc(){
//     let arr = [2,3,4,5,6,8];
//     for(let i = 0; i < arr.length; i++){
//         console.log(arr[i]);
//     }
//     for(let a of arr){
//         console.log(a);
//     }
// }

//array of object 
// function abc(){
//     //single object
//     let a = {
//         name : "ccc"
//     }
//     console.log(a.name, a["name"])

//     //multiple objects
//     let ob = [{names:"abc", classes:"xyz"}, //0
//     {names:"abc", classes:"xyz"}, //1
//     {names:"abc", classes:"xyz"},
//     {names:"abc", classes:"xyz"},
//     {names:"abc", classes:"xyz"},
// ]
// for(let ob in obs){
//     console.log(obs[ob][1])
// }
// }

// now using the function [non-parameterize]

// let ob = [{names:"aman", classes:"a"}, //0
//     {names:"abhay", classes:"a"}, //1
//     {names:"riya", classes:"a"},
//     {names:"shree", classes:"a"},
//     {names:"nikhil", classes:"a"},
// ]

// ob.sort ((a,b)=> a.names-b.names) //asc
// ob.sort ((a,b)=> b.names-a.names) //desc


// function Names(a){

//     let obs = [{names:"aman", classes:"a"}, //0
//     {names:"abhay", classes:"a"}, //1
//     {names:"riya", classes:"a"},
//     {names:"shree", classes:"a"},
//     {names:"nikhil", classes:"a"},
// ]

// //filter

// let userB = obs.filter((value) => value.classes=="b")
// // return userB

// if(userB){
//     return userB.names
// }
// else{
//     return "B is now found"
// }


//Every 
// function abc(){

//     let obs = [{names:"aman", classes:"a"}, //0
//     {names:"abhay", classes:"sc"}, //1
//     {names:"riya", classes:"sc"},
//     {names:"shree", classes:"sc"},
//     {names:"nikhil", classes:"sc"},
// ]

// let userB = obs.every((value) => value.classes=="sc")

// if(userB){
//     return "all students are of sc section"
// }
// else{
//     let user = obs.filter((value)=> value.classes!="sc");
//     let res = {
//         data:user,
//         message:"all students are not from sc section"
//     }
//     return res;
// }

// }
// console.log(abc())



//     let isuser = obs.some((value)=> value.names==a)
//     if(isuser){
//         return("user found")
//     }
//     else{
//         return "user not found"
//     }
    
// }
// console.log(Names("shree"));











