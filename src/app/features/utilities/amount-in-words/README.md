# Amount in Words (Cheque Writer) (`amount-in-words`)

Escribe montos monetarios en palabras listas para cheques y facturas, incluyendo centavos en formato fraccionario.

## Arquitectura
- `amount-in-words.logic.ts`: Conversión de parte entera y centavos mediante `amountToChequeWords`.
- `amount-in-words.component.{ts,html,scss}`: interfaz dedicada con Angular Signals y Atralume.
- `amount-in-words.spec.ts`: pruebas unitarias verificando resultados y casos límite.
