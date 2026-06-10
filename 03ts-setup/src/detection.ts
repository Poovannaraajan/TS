function provideID(id:string|null){
  if(!id){
    console.log('Please provide ID')
    return
  }
  return id.toUpperCase();
}
//"" false
//null false
//undefined false
//0 false
//NaN false
//' ' true
//non empty string true
//typeof typeguard

//in operator
interface User{
  name:string;
  email:string;
}
interface Admin{
  name:string;
  email:string;
  isAdmin:boolean;
}
//in operator is used to check if a property exists in an object
//indirectly typeguarding for interfaces
function isAdmin(account:User|Admin){
  if('isAdmin' in account){
    return account.isAdmin;
  }
}

type Fish = {
  swim:()=>void;
}
type Bird = {
  fly:()=>void;
}
function isFish(pet:Fish|Bird):pet is Fish{
  return (pet as Fish).swim !== undefined;
}
//is used to create a user defined type guard with return type pet is Fish   
function getFood(pet:Fish|Bird){
  if(isFish(pet)){
    pet
    return 'fish food';
  }else{
    pet
    return 'bird food';
  }
}
//instanceof typeguard class based typeguard
class Car{
  drive(){
    console.log('Driving a car');
  } 
}
class Truck{
  drive(){
    console.log('Driving a truck');
  }
  loadCargo(amount:number){
    console.log('Loading cargo'+amount);
  }
}
function isTruck(vehicle:Car|Truck):vehicle is Truck{
  return vehicle instanceof Truck;
}   
function useVehicle(vehicle:Car|Truck){
  vehicle.drive();  
  if(isTruck(vehicle)){
    vehicle.loadCargo(1000);
  }
}