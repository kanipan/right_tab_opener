// 新しいタブが作成されたときに実行されるリスナー
chrome.tabs.onCreated.addListener(function(newTab) {
    
    // Cmd+Tでも入ってしまう値（元のタブID）を利用する
    const openerId = newTab.openerTabId;
    
    if (openerId !== undefined) {
        
        // openerId を使って、元のタブ（親タブ）の情報を直接取得する
        chrome.tabs.get(openerId, function(openerTab) {
            
            // 該当するタブが存在し、かつ閉じられていないことを確認
            if (openerTab) {
                // 親タブのインデックスの右隣に新しいタブを移動（+1）
                chrome.tabs.move(newTab.id, { index: openerTab.index + 1 }, function() {
                    // 移動後、新しいタブをアクティブにする
                    chrome.tabs.update(newTab.id, { active: true });
                });
            }
        });
        
    } else {
        // openerId が設定されていない場合（純粋な新規ウィンドウからの作成など）
        // 処理をスキップし、デフォルトの位置に任せる
        console.log("Opener ID is undefined. Skipping tab move.");
    }
});
