abstract class TakePhoto{
  constructor(
    public cameraMode: string,
    public filter: string
  ){}
}
//we cannot declare abstract class
class Instagram extends TakePhoto{
  constructor(cameraMode:string,filter:string,public burst:number){
    super(cameraMode,filter)
  }
}
//only declare class using abstract class
const grind=new Instagram('','',12);