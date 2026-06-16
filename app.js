import { router } from "./router.js";

const navigate = url => {
history.pushState(null,null,url);
router();
};

document.addEventListener("click",e=>{

if(e.target.matches("[data-link]")){
e.preventDefault();
navigate(e.target.href);
}

});

window.addEventListener("popstate",router);

router();