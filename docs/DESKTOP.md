# Aplicativo desktop do SVG Que Carrega

O shell desktop em `electron/` carrega o mesmo build estático da versão web, com isolamento de contexto, sandbox ligado, integração com Node desligada no renderizador e navegação externa bloqueada, salvo o repositório oficial.

Para empacotar localmente, instale o Electron como dependência de desenvolvimento na sua máquina e rode o build antes de abrir a janela. O instalador não é distribuído por este repositório: a entrega pública é o código, a versão web e o shell auditável. Essa é a ressalva honesta do nascimento.

A checagem de SVG é a mesma da web: leitura de texto local, sem executar o arquivo e sem rede.
