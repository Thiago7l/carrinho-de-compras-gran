document.addEventListener('DOMContentLoaded', () => {
    const atualizarTotais = () => {
        let subtotalGeral = 0;
        const itens = document.querySelectorAll('.cart .row.border-top, .cart .row.border-bottom');

        itens.forEach(item => {
            const precoElemento = item.querySelector('.preco-unitario');
            const qtdElemento = item.querySelector('.qtd-valor');
            const totalItemElemento = item.querySelector('.total-item');

            if (precoElemento && qtdElemento) {
                const preco = parseFloat(precoElemento.dataset.preco);
                const qtd = parseInt(qtdElemento.innerText);
                const totalItem = preco * qtd;

                totalItemElemento.innerText = `R$ ${totalItem.toFixed(2).replace('.', ',')}`;
                subtotalGeral += totalItem;
            }
        });

        document.querySelector('.subtotal-geral').innerText = `R$ ${subtotalGeral.toFixed(2).replace('.', ',')}`;
    };

    // Lógica para os botões + e -
    document.querySelectorAll('.btn-qtd').forEach(botao => {
        botao.addEventListener('click', (e) => {
            e.preventDefault();
            const container = e.target.closest('.col');
            const qtdElemento = container.querySelector('.qtd-valor');
            let qtd = parseInt(qtdElemento.innerText);

            if (e.target.classList.contains('mais')) {
                qtd++;
            } else if (e.target.classList.contains('menos') && qtd > 1) {
                qtd--;
            }

            qtdElemento.innerText = qtd;
            atualizarTotais();
        });
    });

    atualizarTotais();
});