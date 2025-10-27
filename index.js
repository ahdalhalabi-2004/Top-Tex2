let title = document.getElementById("title");
let Category = document.getElementById("Category");
let size = document.getElementById("size");
let color = document.getElementById("color");
let price = document.getElementById("price");
let delevary = document.getElementById("dilevary");
let total = document.getElementById("total");
let count = document.getElementById("count");
let btncreate = document.getElementById("btncreate");
let search = document.getElementById("search");
let btnsearch = document.getElementById("btnsearch");
let tbody = document.getElementById("tbody");
let btnScroll = document.getElementById("Scroll");
let group1 = document.querySelectorAll("#Category, #size, #color");
let group2 = document.querySelectorAll("#price, #dilevary");
let mood = "add product" ;
let ahd ; 
let savedata ;

function makeFlexGroup(group) {
  let wrapper = document.createElement("div");
  wrapper.style.display = "flex";
  wrapper.style.flexWrap = "wrap";
  wrapper.style.justifyContent = "center";
  wrapper.style.gap = "10px";
  wrapper.style.margin = "10px auto";
  wrapper.style.width = "100%";

  group.forEach(el => {
    el.style.flex = "1 1 100px";
    el.style.minWidth = "120px";
    el.style.textAlign = "center";
    el.style.margin = "5px";
    el.parentNode.insertBefore(wrapper, el);
    wrapper.appendChild(el);
  });
}

makeFlexGroup(group1);
makeFlexGroup(group2);

window.onscroll = function()
{
    if(this.scrollY >= 400)
    {
        btnScroll.style.display = "block"
    }
    else
    {
        btnScroll.style.display="none"
    }
}
    btnScroll.onclick = function()
    {
        scroll(0,0)
    }



function cleardatawithinput()
{
    title.value ="";
    Category.value ="";
    size.value ="";
    color.value ="";
    price.value ="";
    delevary.value ="";
    price.value ="";
    count.value ="";
    total.innerHTML = "";
}

function gettotal()
{
    if(price.value != '')
    {
        let result = (+price.value + +delevary.value)
        total.innerHTML = result + " : الحساب"     
        total.style.backgroundColor = "rgba(9, 152, 9, 1)"  
        total.style.borderRadius = "7px"  
        total.style.alignItems = "center"  

    }
    else
    {
        total.innerHTML = 'يجب كتابة السعر اولا'
        total.style.backgroundColor = "rgba(184, 6, 6, 1)"
        total.style.borderRadius = "5px"  
    }
}



if(localStorage.product != null)
{
    savedata=JSON.parse(localStorage.product);

}
else
{
    savedata = [];
}
btncreate.onclick =function ()
{
    let newobject =
    {
        title:title.value , 
        Category:Category.value,
        size:size.value,
        color:color.value,
        price:price.value,
        delevary:delevary.value,
        count:count.value,
        total:total.innerHTML,
    }
        if(mood === "add product")
        {
                    if( newobject.count > 1 )
        {
            for ( let x = 0; x < newobject.count; x++) 
            {
                savedata.push(newobject);
            }
        }
        else
        {
            savedata.push(newobject);
        }
        }
        else
        {
            savedata[ahd]=newobject
            count.style.display = "inline-block"
            btncreate.innerHTML = "Add Product"
        }
    localStorage.setItem("product",JSON.stringify(savedata));
    cleardatawithinput();
    showdatainyable();
};


function showdatainyable()
{
    let table = '';
    for (let x = 0; x < savedata.length ; x++) {
            
        table += 
        `
                    <tr>
                        <td>${x + 1}</td>
                        <td>${savedata[x].title}</td>
                        <td>${savedata[x].Category}</td>
                        <td>${savedata[x].size}</td>
                        <td>${savedata[x].color}</td>
                        <td>${savedata[x].price}</td>
                        <td>${savedata[x].delevary}</td>
                        <td>${savedata[x].total}</td>
                        <td><button onclick="updatedataintable(${x})"  id="up">Update</button></td>
                        <td><button onclick="deleteonedataintable(${x})" id="de">Delete</button></td>
                    </tr>
                    
        `
    }
    tbody.innerHTML =table;
}
showdatainyable();

function deleteonedataintable(x)
{
    savedata.splice(x,1);
    localStorage.product=JSON.stringify(savedata);
    showdatainyable();

}

function updatedataintable(x)
{
    title.value = savedata[x].title;
    Category.value = savedata[x].Category;
    size.value = savedata[x].size;
    color.value = savedata[x].color;
    price.value = savedata[x].price;
    delevary.value = savedata[x].delevary;
    count.style.display = "none";
    btncreate.innerHTML = " Update "
    ahd = x
    mood = "update"
    showdatainyable();
}

btnsearch.onclick = function ()
{   
        let value = search.value;
        let table = '' ;
    for ( let x = 0; x < savedata.length; x++ ) 
    {
        if(savedata[x].title.includes(value))
        {
                    table += 
        `
                    <tr>
                        <td>${x + 1}</td>
                        <td>${savedata[x].title}</td>
                        <td>${savedata[x].Category}</td>
                        <td>${savedata[x].size}</td>
                        <td>${savedata[x].color}</td>
                        <td>${savedata[x].price}</td>
                        <td>${savedata[x].delevary}</td>
                        <td>${savedata[x].total}</td>
                        <td><button onclick="updatedataintable(${x})"  id="up">Update</button></td>
                        <td><button onclick="deleteonedataintable(${x})" id="de">Delete</button></td>
                    </tr>
                    
        `
        }
            tbody.innerHTML =table;
    }
}