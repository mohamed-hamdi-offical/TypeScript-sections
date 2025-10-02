

// let username: number;
// username = 3;
// -----------------------
// let title ;
// title = "hello world";
// ----------------------

// Array
// const profilename: { id: number, name: string, age: number, hoppies:string[], } =
// {
//     id: 1,
//     name: "John",
//     hoppies:["cricket","football"],
//     age: 30

//     }

// -----------------------------------
// table
// const Numbers: number[] = [1, 2, 3, 4, 5];
// const lists: [string, number, { username: string }, boolean, string] = ["mohamed", 3, { username: "Ali" }, false, "Ali"];
// console.log(lists);
// -----------------------------------
// spread ...

// const userprofiles:{
//     id: number, name: string, age: number, hobbies: string[], role: [number, string] } =
// {
//     id: 1,
//     name: "John",
//     hobbies: ["cricket", "football"],
//     age: 30,
//     role: [2, "author"]

// }
// const listes: {
//     id: number;
//     name: string;
//     age: number;
//     hobbies: string[];
//     role: [number, string];
//     address: string;
// } = {
//     ...userprofiles,
//     address: "cairo",
// };
// console.log(userprofiles);
// console.log(listes);
// -----------------------------------
// INTERFACE
//  interface IUser {
//     id: number;
//     name: string;
//     age: number;
//     email: string;
//     isAdmin: boolean;
//     address?: string;
// }

// const Userporfile: IUser = {
//     id: 1,
//     name: "John",
//     age: 30,
//     email: "@gmail.com",
//     isAdmin: false,
// };

// const admin:IUser= {
//     ...Userporfile,
//     address: "cairo",
// };

// console.log(Userporfile);
// console.log(admin);
// =----------------------------------
// extend interface
// interface IUser {
//     id: number;
//     name: string;
//     age: number;
//     email: string;
//     isAdmin: boolean;
//     image?: string;
// }
// interface IAdmin extends IUser{
//     address: string;
// }
// const Userpofile: IUser = {
//     id: 1,
//     name: "John",
//     age: 30,
//     email: "@gmail.com",
//     isAdmin: false,
// }
// const Use: IAdmin = {
//     ...Userpofile,
//     address: "cairo",
//     image: "image.png"
// }
// console.log(Userpofile);
// console.log(Use);
// -----------------------------------
// UNION TYPE
//
// =----------------------------------
// record
// interface IUser {
//     id: number;
//     name: string;
//     age: number;
// }

// const admin: Record < string, number | string> = {
//     id: 1,
//     email: "admin@gmail.com",
//     age: 30,
// }
//  admin['age']= 50;
// console.log(admin);4
// =----------------------------------
// keyof
// interface IAdmins {
//     id: number;
//     name: string;
//     age: number;
// }
// type Userkeys = keyof IAdmins;
// const customer: IAdmins = {
//     id: 1,
//     name: "John",
//     age: 30,

// }

// function getcustomer( obj:IAdmins ,key:Userkeys) {
//         return obj[key];
// }
// console.log(getcustomer(customer, 'name'));
// =====================================
// Aray of object
// const [a, b] = [2, 4];
// console.log(a,b)
// ======================
// function subfunction(a: number, b: number ,c: number) {
//     return a * c * b;
    
// }
// console.log(subfunction(2, 3, 4));
// =================================
// enum
// enum diricition {
//     "up",
//     "down",
//     "left",
//     "right"
    


// }
// const playeration = diricition.right

// console.log(playeration);
// =========================================
// status code
enum Statuscode {
    success = 200,
    notfound = 404,
    servererror = 500
    
}
 function handelresponse(status:Statuscode){
     switch (status) {
         case Statuscode.success:
             console.log(" success: the request was successful"); 
                break;
     }
     switch (status) {
         case Statuscode.notfound:
                console.log(" notfound: the requested resource was not found");
             
             break;
         case Statuscode.servererror:
                console.log(" servererror: an error occurred on the server");
         default:
             console.log("unknown status code");
             break;
     }
}
