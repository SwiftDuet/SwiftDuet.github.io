import SwiftDuet

// MARK: The texts

extension StandardTexts {
    static var portuguese: StandardTexts {
        var texts = StandardTexts()

        // The menus
        texts.fileMenu = "&Ficheiro"
        texts.editMenu = "&Editar"
        texts.windowMenu = "&Janela"

        // Their items
        texts.close = "&Fechar"
        texts.undo = "&Desfazer"
        texts.redo = "&Refazer"
        texts.cut = "Cor&tar"
        texts.copy = "&Copiar"
        texts.paste = "Co&lar"
        texts.delete = "&Apagar"
        texts.selectAll = "&Selecionar tudo"

        // The dialogs
        texts.okButton = "OK"
        texts.cancelButton = "Cancelar"

        // MARK: Only on macOS

        texts.about = "Acerca da Pastelaria"
        texts.services = "Serviços"
        texts.hide = "Ocultar a Pastelaria"
        texts.hideOthers = "Ocultar as outras"
        texts.showAll = "Mostrar tudo"
        texts.quit = "&Sair da Pastelaria"
        texts.minimize = "Minimizar"
        texts.zoom = "Ampliar"
        texts.bringAllToFront = "Passar tudo para a frente"
        return texts
    }
}
