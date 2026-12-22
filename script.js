const studentForm=document.getElementById('studentForm')
const studentData=document.getElementById('studentData')
console.log(studentForm)

let count=1;
studentForm.addEventListener('submit',(e)=>{
    e.preventDefault()
    const firstName=document.getElementById('firstName').value;
    const lastName=document.getElementById('lastName').value;
    const email=document.getElementById('email').value;
    const address=document.getElementById('address').value;
    const pincode=document.getElementById('pincode').value;
    const  gender=document.querySelector('input[name=gender]:checked').value;
    const state=document.getElementById('state').value;
    const country=document.getElementById('country').value;
    const values=[count,firstName,lastName,email,address,pincode,gender,state,country]
    


    const row=studentData.insertRow()

    values.forEach((val)=>{
        const cell = row.insertCell();
        cell.textContent = val;
    })

    count++;
    studentForm.reset()
})
