import { Routes } from '@angular/router';

export const routes: Routes = 
[{
    path : '',
    pathMatch: 'full',
    loadComponent: ()  =>{
        return import('./components/register/register').then((m)=>m.Register)
    }
},
{
path: 'todos',
loadComponent:()=>{
return import('./todos/todos').then((m)=>m.Todos)
}
},
{
path:"counter",
loadComponent:()=>{
    return import("./components/counter/counter").then((m)=>m.Counter)
}

},
{
path: "temp",
    loadComponent:()=>{
        return import("./components/temp/temp").then((m)=>m.Temp)
    }
},
{
path: "all",
loadComponent(){
    return import("./users/users").then((m)=>m.Users)
}
}
];
