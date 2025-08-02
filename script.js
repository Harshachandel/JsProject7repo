
document.querySelector('#Admit_form').addEventListener('submit',(eve) =>{
    eve.preventDefault()
    
const p_name = document.querySelector('#p_name').value
const p_mobile = document.querySelector('#p_mobile').value
const disease_name = document.querySelector('#disease_name').value
const p_r_name = document.querySelector('#p_r_name').value
const p_r_mobile = document.querySelector('#p_r_mobile').value
const p_r_relation = document.querySelector('#p_r_relation').value

var result;
class Person{
    constructor(who,name,mobile){
        this.who = who
        this.name = name
        this.mobile = mobile
    }

    output(){
        result = `Role : ${this.who} <br> Name : ${this.name} , Mobile.no : ${this.mobile}`
    }
}

class Patient extends Person{
    constructor(who,name,mobile,diseaes){
        super(who,name,mobile)
        this.diseaes = diseaes
    }
    output(){
        super.output()
        result += `, Disease : ${this.diseaes}`
    }
}


class Relative extends Person{
    constructor(who,name,mobile,relation){
        super(who,name,mobile)
        this.relation = relation
    }
    output(){
        super.output()
        result += `, Relation : ${this.relation} `
    }
}

p1 = new Patient("Patient",p_name,p_mobile,disease_name)
p1.output()

document.querySelector('#patient_div').innerHTML = result 

r1 = new Relative("Relative",p_r_name,p_r_mobile,p_r_relation)
r1.output()

document.querySelector('#relative_div').innerHTML = result 


} );
