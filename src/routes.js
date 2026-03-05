import { createMemoryHistory,createRouter } from "vue-router";
import Home from "./Home.vue";
import Product from "./Product.vue";
import Login from "./Login.vue";
import Shop from "./Shop.vue";

const routes =[
    {path:"/",component:Home},
    {path:"/product",component:Product},
    {path:"/Login",component:Login},
    {path:"/Shop",component:Shop},
]
export const router = createRouter({
    history:createMemoryHistory(),
    routes
})