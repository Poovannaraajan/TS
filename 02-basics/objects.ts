//working with objects
type User1={
  name:string,
  isactive:boolean
}
interface User{
  name:string,
  isactive:boolean
}
function createUser(param:User):User{
  return {name:'poovannaraajan',isactive:true};
}
const obj=createUser({name:'sanpo',isactive:true});
//readonly
type User2={
  readonly _id:string,
  name:string,
  email:string,
  isActive:true
  creditcardDetails?:number//optional
}
let use:User2={
  _id:'1235',
  name:'ep',
  email:'ep@123',
  isActive:true
}
type userdet=User & User2;

export{};