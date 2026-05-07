
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;

// حساب الإجمالي الحقيقي
function getTotal(){

    if(price.value != ''){

        let oneProduct =
        (+price.value + +taxes.value + +ads.value) - +discount.value;

        let finalResult = oneProduct * (+count.value || 1);

        total.innerHTML = finalResult;

        total.style.background = '#2e7d32';

    }else{

        total.innerHTML = '';
        total.style.background = '#c62828';

    }

}

let dataPro;

if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product);
}else{
    dataPro = [];
}

submit.onclick = function(){

    let oneProduct =
    (+price.value + +taxes.value + +ads.value) - +discount.value;

    let finalTotal =
    oneProduct * (+count.value || 1);

    let newPro = {

        title:title.value,
        price:price.value,
        count:count.value,
        category:category.value,
        total:finalTotal

    }

    if(title.value != '' && price.value != '' && category.value != ''){

        if(mood === 'create'){

            dataPro.push(newPro);

        }else{

            dataPro[tmp] = newPro;

            mood = 'create';

            submit.innerHTML = 'إضافة المنتج';

        }

        localStorage.setItem('product', JSON.stringify(dataPro));

        clearData();

        showData();

    }

}

function clearData(){

    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';

}

function showData(){

    let table = '';
    let stockTotal = 0;

    for(let i = 0; i < dataPro.length; i++){

        stockTotal += Number(dataPro[i].total);

        table += `
        <tr>

            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].count}</td>
            <td>${dataPro[i].category}</td>

            <td>
                <button onclick="updateData(${i})" id="update">تعديل</button>
            </td>

            <td>
                <button onclick="deleteData(${i})" id="delete">حذف</button>
            </td>

        </tr>
        `;

    }

    document.getElementById('tbody').innerHTML = table;

    document.getElementById('productsCount').innerHTML = dataPro.length;

    document.getElementById('stockTotal').innerHTML = stockTotal + ' جنيه';

}

showData();

function deleteData(i){

    dataPro.splice(i,1);

    localStorage.product = JSON.stringify(dataPro);

    showData();

}

function updateData(i){

    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    count.value = dataPro[i].count;
    category.value = dataPro[i].category;
    total.innerHTML = dataPro[i].total;

    submit.innerHTML = 'تحديث المنتج';

    mood = 'update';

    tmp = i;

}

let searchMood = 'title';

function getSearchMood(id){

    let search = document.getElementById('search');

    if(id == 'searchTitle'){

        searchMood = 'title';
        search.placeholder = 'ابحث بالاسم';

    }else{

        searchMood = 'category';
        search.placeholder = 'ابحث بالقسم';

    }

    search.focus();
    search.value = '';

    showData();

}

function searchData(value){

    let table = '';

    for(let i = 0; i < dataPro.length; i++){

        if(searchMood == 'title'){

            if(dataPro[i].title.includes(value)){

                table += row(i);

            }

        }else{

            if(dataPro[i].category.includes(value)){

                table += row(i);

            }

        }

    }

    document.getElementById('tbody').innerHTML = table;

}

function row(i){

    return `
    <tr>

        <td>${i+1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].count}</td>
        <td>${dataPro[i].category}</td>

        <td>
            <button onclick="updateData(${i})" id="update">تعديل</button>
        </td>

        <td>
            <button onclick="deleteData(${i})" id="delete">حذف</button>
        </td>

    </tr>
    `;

}
