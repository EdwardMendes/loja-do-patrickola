//               0            1            2             3          4           5           6            7
const roupas = ["Camiseta", "Calça Jeans", "Jaqueta", "Moletom", "Vestido", "Boné", "Tênis", "Casaco"]
const precos = [  79.90   ,    189.90   ,   349.90   ,   229.90  ,   159.90  ,   69.90 ,  299.90 ,   399.90 ]

function mostrarVitrine() {
    let contador = 0
    while (contador < roupas.length) {
        console.log(roupas[contador] + " - R$ " + precos[contador].toFixed(2))
        contador = contador + 1
    }
    console.log("################################################")
}

// Adicionar novo produto na vitrine
function novoProduto(peca, preco) {
    roupas.push(peca)
    precos.push(preco)
}

// Remover produto por índice
function deletarProduto(indice) {
    if (indice >= 0 && indice < roupas.length) {
        roupas.splice(indice, 1)
        precos.splice(indice, 1)
    } else {
        console.log("Índice inválido!")
    }
}

// Testando o código
console.log("VITRINE INICIAL:")
mostrarVitrine()

novoProduto("Shorts tactel", 89.90)
console.log("\nAPÓS ADICIONAR SHORTS:")
mostrarVitrine()

deletarProduto(1)  // remove Calça Jeans
console.log("\nAPÓS REMOVER CALÇA JEANS:")
mostrarVitrine()

novoProduto("Blusa de manga longa", 139.90)
novoProduto("Cachecol", 49.90)
console.log("\nAPÓS ADICIONAR MAIS ITENS:")
mostrarVitrine()