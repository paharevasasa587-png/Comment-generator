import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('Comment Generator plugin is now active!');
    
    // Регистрируем команду для вставки комментария
    let disposable = vscode.commands.registerCommand(
        'comment-generator.insertComment', 
        () => {
            insertCommentTemplate();
        }
    );

    context.subscriptions.push(disposable);
}

export function deactivate() {}

/**
 * Основная функция для вставки шаблона комментария
 */
function insertCommentTemplate(): void {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage( 'No active text editor found!');
        return;
    }

    const position = editor.selection.active;
    const commentText = generateComment();
    
    editor.edit(editBuilder => {
        editBuilder.insert(position, commentText);
    }).then(success => {
        if (success) {
            vscode.window.showInformationMessage(' Comment inserted successfully!');
        } else {
            vscode.window.showErrorMessage(' Failed to insert comment');
        }
    });
}

/**
 * Генерирует шаблон комментария
 */
function generateComment(): string {
    const now = new Date();
    const dateString = now.toLocaleDateString('ru-RU');
    const timeString = now.toLocaleTimeString('ru-RU');
    
    return `\n/**\n * [Ваш комментарий здесь]\n * Автор: Иванов И.И.\n * Дата: ${dateString} ${timeString}\n */\n`;
}
