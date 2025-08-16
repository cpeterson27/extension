const vscode = require('vscode');

function activate(context) {
  let disposable = vscode.commands.registerCommand('extension.showQuickSnippet', function () {
    vscode.window.showInformationMessage('QuickSnippet: Snippet inserted!');
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};


