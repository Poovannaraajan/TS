// console.log("Hello World");
class User{
  private email:string
  readonly name:string
  protected aadhar:number
  city?: string
  constructor(email:string,name:string,aadhar:number){
    this.email=email;
    this.name=name;
    this.aadhar=aadhar;
  }
}
class User1{
  constructor(public email:string,public name:string){
  }
}
const snp=new User('h@h.com','sanpo',34567);
// getters and setters for private class data
//admin cannot read private var of User can read public and protected var
//protected var not accessible outside
class admin extends User{

}