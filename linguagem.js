function liguagemDosGatosECachorros() {
    if (animal === cachorro) {
        return "au au";
    } else if (animal === gato) {
        return "miau";
    } else if (animal === "vaca") {
        return "muu";
    }
    else {
        return "Informe gato, vaca ou cachorro";
        //versao switch case
    }
}