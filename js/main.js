// get total 
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxis = document.getElementById('taxis');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let mood='create';
let temp;
function getTotal(){
    if(price.value!=''){
        let result = (Number(price.value) + Number(taxis.value) + Number(ads.value)) - Number(discount.value);
        total.innerHTML= result;
        total.style.background='#22c119';
    }
    else{
        total.innerHTML="";
        total.style.background='rgb(161, 12, 12)';
    }
}

// create product
let dataProduct; 
if(localStorage.product != null){
    dataProduct = JSON.parse(localStorage.product);
} else {
    dataProduct = [];
}

submit.onclick = function(){
    let newProduct = {
        title: title.value,
        price: price.value,
        taxis: taxis.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    }

    // خطأ: استخدام dataProduct.count بدل newProduct.count
    // if(dataProduct.count > 1){
    //     for(let i=0; i < dataProduct.count; i++){
    //         dataProduct.push(newProduct);
    //     }
    // }
    // ✅ التصحيح:
   if (title.value.trim() !== '' && price.value.trim() !== '' && category.value.trim() !== '' && newProduct.count < 101)
{
    if(mood ==='create'){
        if(newProduct.count > 1){
            for(let i = 0; i < newProduct.count; i++){
                dataProduct.push(newProduct);
        }
        } else {
            dataProduct.push(newProduct);
        }
    }else{
       dataProduct[temp] =newProduct;
        mood='create';
        submit.innerHTML='CREATE';
        count.style.display ='block';
        submit.style.background='#dc3545';
    }
    clearData();
}


    // save localStorage 
    localStorage.setItem('product', JSON.stringify(dataProduct));
    displayData();
}

// clear data after create
function clearData(){
    title.value = '';
    price.value = '';
    taxis.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
    total.style.background='rgb(161, 12, 12)';
}

// read 
function displayData(){
    let table = '';
    for(let i = 0; i < dataProduct.length; i++){
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}</td>
            <td>${dataProduct[i].taxis}</td>
            <td>${dataProduct[i].ads}</td>
            <td>${dataProduct[i].discount}</td>
            <td>${dataProduct[i].category}</td>
            <td>${dataProduct[i].total}</td>
            <td><button onclick='updateData(${i})' id="update" class="btn btn-warning btn-sm">Update</button></td>
            <td><button onclick='deleteData(${i})' id="delete" class="btn btn-danger btn-sm">Delete</button></td>
        </tr>
        `;
    }

    document.getElementById('tbody').innerHTML = table;
    let btnDelete = document.getElementById('deleteAll');
    if(dataProduct.length > 0){
        btnDelete.innerHTML = `<button onclick='deleteAll()' class="btn btn-danger w-100 mb-3">Delete All(${dataProduct.length})</button>`;
    } else {
        btnDelete.innerHTML = '';
    }
}
displayData();

// delete single item
function deleteData(i){   
    dataProduct.splice(i, 1);
    localStorage.setItem('product', JSON.stringify(dataProduct));
    displayData();
}

// delete all items
function deleteAll(){
    // خطأ: هذا السطر لا يحذف شيء من localStorage
    // localStorage.delete;

    // ✅ التصحيح:
    localStorage.removeItem('product');

    dataProduct.splice(0);
    displayData();
}

// update
function updateData(i){
    title.value = dataProduct[i].title;
    price.value =dataProduct[i].price;
    taxis.value =dataProduct[i].taxis;
    ads.value =dataProduct[i].ads;
    discount.value =dataProduct[i].discount;
    getTotal();
    count.style.display ='none';
    category.value =dataProduct[i].category;
    submit.innerHTML='UPDATE';
    submit.style.background='rgba(12, 161, 12, 1)';
    mood='update';
    temp=i;
    scroll({
        top:0,behavior:'smooth',
    })
}
// search
let searchMood='title';
function getSearchMood(id){
    let search=document.getElementById('search')
    if(id=='searchTitle'){
        searchMood='title';
    }else{
        searchMood='category';
    }
     search.placeholder=`Search By ${searchMood}`;
    search.focus();
    search.value='';
    displayData();
}
function searchData(value){
    let table = '';
    value = value.toLowerCase();
    for (let i = 0; i < dataProduct.length; i++) {
    if (searchMood == 'title') {
        
            if (dataProduct[i].title.toLowerCase().includes(value)) {
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxis}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].category}</td>
                    <td>${dataProduct[i].total}</td>
                    <td><button onclick='updateData(${i})' id="update" class="btn btn-warning btn-sm">Update</button></td>
                    <td><button onclick='deleteData(${i})' id="delete" class="btn btn-danger btn-sm">Delete</button></td>
                </tr>
                `;
            }
    } else {

            if (dataProduct[i].category.toLowerCase().includes(value)) {
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataProduct[i].title}</td>
                    <td>${dataProduct[i].price}</td>
                    <td>${dataProduct[i].taxis}</td>
                    <td>${dataProduct[i].ads}</td>
                    <td>${dataProduct[i].discount}</td>
                    <td>${dataProduct[i].category}</td>
                    <td>${dataProduct[i].total}</td>
                    <td><button onclick='updateData(${i})' id="update" class="btn btn-warning btn-sm">Update</button></td>
                    <td><button onclick='deleteData(${i})' id="delete" class="btn btn-danger btn-sm">Delete</button></td>
                </tr>
                `;
            }
        }
    }
    document.getElementById('tbody').innerHTML = table;
}
// function searchData(value){
//     let table='';
//     if(searchMood=='title'){
//         for(let i=0;i<dataProduct.length;i++){
//             if(dataProduct[i].title.toLowercase().includes(value)){
//                 table += `
//                 <tr>
//                     <td>${i}</td>
//                     <td>${dataProduct[i].title}</td>
//                     <td>${dataProduct[i].price}</td>
//                     <td>${dataProduct[i].taxis}</td>
//                     <td>${dataProduct[i].ads}</td>
//                     <td>${dataProduct[i].discount}</td>
//                     <td>${dataProduct[i].category}</td>
//                     <td>${dataProduct[i].total}</td>
//                     <td><button onclick='updateData(${i})' id="update" class="btn btn-warning btn-sm">Update</button></td>
//                     <td><button onclick='deleteData(${i})' id="delete" class="btn btn-danger btn-sm">Delete</button></td>
//                 </tr>
//                 `;
//             }
//         }
//     }else{
//             for(let i=0;i<dataProduct.length;i++){
//             if(dataProduct[i].category.toLowercase().includes(value)){
//                 table += `
//                 <tr>
//                     <td>${i}</td>
//                     <td>${dataProduct[i].title}</td>
//                     <td>${dataProduct[i].price}</td>
//                     <td>${dataProduct[i].taxis}</td>
//                     <td>${dataProduct[i].ads}</td>
//                     <td>${dataProduct[i].discount}</td>
//                     <td>${dataProduct[i].category}</td>
//                     <td>${dataProduct[i].total}</td>
//                     <td><button onclick='updateData(${i})' id="update" class="btn btn-warning btn-sm">Update</button></td>
//                     <td><button onclick='deleteData(${i})' id="delete" class="btn btn-danger btn-sm">Delete</button></td>
//                 </tr>
//                 `;
//             }
//         }
//     }
//     document.getElementById('tbody').innerHTML = table;
// }
// data clean
