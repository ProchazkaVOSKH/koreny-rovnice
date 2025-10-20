const tbxKoefA = document.getElementById("tbxKoefA");
const tbxKoefB = document.getElementById("tbxKoefB");
const tbxKoefC = document.getElementById("tbxKoefC");
const txaResult = document.getElementById("txaResult");


function korenyRovnice() {
    let a = Number(tbxKoefA.value);
    let b = Number(tbxKoefB.value);
    let c = Number(tbxKoefC.value);
    if (a!=0) {
        // řešení kvadratické rovnice
        // let D = Math.pow(b, 2) - 4 * a * c;
        let D = b * b - 4 * a * c;
        if (D==0) {
            // počítám jeden kořen
            let x = -b / (2 * a);
            txaResult.value = "Jeden kořen kvadratické rovnice x=" + x;
        }
        else {
            if (D>0) {
                // počítám dva kořeny
                let x1 = (-b + Math.sqrt(D)) / (2 * a);
                let x2 = (-b - Math.sqrt(D)) / (2 * a);
                txaResult.value = "Dva kořeny kvadratické rovnice x1=" + x1 +
                                  ", x2=" + x2;
            }
            else {
                // nejsou reálné kořeny
                txaResult.value = "Nejsou reálné kořeny kvadratické rovnice";
            }
        }
    } 
    else {
        if (b!=0) {
            // řešení lineární rovnice
            let x = -c / b;
            txaResult.value = "Kořen lineální rovnice x=" + x;
        }
        else {
            // nemám co počítat
            if (c==0) {
                txaResult.value = "Nekonečně mnoho řešení";
            }
            else {
                txaResult.value = "Není žádné řešení";
            }
        }
    }
}