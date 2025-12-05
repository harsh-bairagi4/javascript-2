const subscribe = document.getElementById('isSubscribe');
const visacard = document.getElementById('visacard');
const mastercard = document.getElementById('mastercard');
const rupaycard = document.getElementById('rupaycard');
const subresult = document.getElementById('subresult');
const cardresult = document.getElementById('cardresult');
const submitBtn = document.getElementById('submitBtn');

submitBtn.onclick = function(){
    if(subscribe.checked){
        subresult.textContent = `You are subscribed`
    }
    else{
        subresult.textContent = `You are not subscribed to any service`;
    }
    if(visacard.checked){
        cardresult.textContent = `You are paying wiht VISA card`;
    }
    else if(mastercard.checked){
        cardresult.textContent = `You are paying wiht MASTER CARD`;
    }
    else if(rupaycard.checked){
        cardresult.textContent = `You are paying wiht RUPAY CARD`;
    }
    else{
        cardresult.textContent = `You must select a payment type`;
    }
}