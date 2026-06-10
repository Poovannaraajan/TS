type User={
  name:string;
  email:string;
  id:string;
  age?:number;
}
//Partial makes all properties optional
type PartialUser=Partial<User>;
//Required makes all properties required
type RequiredUser=Required<User>;
//Readonly makes all properties readonly
type ReadonlyUser=Readonly<User>;
//Pick picks specified properties from a type
type UserNameAndEmail=Pick<User,'name'|'email'>;
//Omit omits specified properties from a type
type UserWithoutEmail=Omit<User,'email'>;