function salary(daysWork,daysvalue){
    let salary=daysWork*daysvalue;
    let minSalary=1423500;
    let transport;
    if (salary<=minSalary*2){
        transport=salary+200000;
    }else {transport=0
    };

    let health=salary*0.12;
    let pension=salary*0.16;
    let arl= salary*0.052;
    let retention;

    if (salary>=minSalary*4){
        let retention=salary*0.04;
    }else {retention = 0
    }

    let deductibles=health+pension+arl+retention;

    let totalSalary=salary-deductibles;

     console.log("salary:" +salary);
     console.log("transport:" +transport);
     console.log("health:" +health);
     console.log("pension:" +pension);
     console.log("arl:" +arl);
     console.log("retention:" +retention);
     console.log("deductibles:" +deductibles);
     console.log("totalSalary:" +totalSalary);


    return console.log;

}
salary(68000,30)