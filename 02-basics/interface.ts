interface user{
  name: string,
  email: string,
  userId: number,
  googleId?: string
  startTrail(param:number):string//function output
}
const sanpo:user={
  name:"poo",
  email:"poo.vit",
  userId:12324,
  startTrail:(param) =>{
    return "hello";
  }
}
//reopening of interface 
interface user{
  githubid?:string
}
sanpo.startTrail(1);
//user + admin props
interface Admin extends user{
  role:"admin" | "ta" |"learner"
}
export {}