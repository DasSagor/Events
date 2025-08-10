function subscribe(){
    document.getElementById('btn').innerHTML='Subscribed'
    document.getElementById('btn').style.background='#262626'
}

function like(){
    document.getElementById('like').innerHTML = '<i class="fa-solid fa-thumbs-up"></i> Liked'
}

function keyPress(){
    document.getElementById('text').innerHTML='Key presed 😊😊'
}

document.getElementById('body').onclick = function(){
    document.getElementById('like').innerHTML = 'Liked'
}