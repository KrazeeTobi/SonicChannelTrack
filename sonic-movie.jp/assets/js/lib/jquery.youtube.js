;(function( $ ) {

  // --------------------------------------------------
  // グローバル変数
  // --------------------------------------------------

  let player;
  let playerReady = false;
  let youtubeApiReady = false;



  // --------------------------------------------------
  // YouTube機能
  // --------------------------------------------------

  var youtube = {

    // YouTube IFrame APIを非同期で読み込む
    init : function() {
      loadYouTubeAPI();
    },


    // プレイヤーを初期化（YouTube APIが準備完了した際に呼び出される関数）
    onYouTubePlayerAPIReady : function(index, list) {
      player = new YT.Player('yt-player-iframe', {
        videoId          : list[index],
        playerVars : {
          'enablejsapi'    : 1,
          'autoplay'       : 1,
          'modestbranding' : 1,
          'autohide'       : 1,
          'rel'            : 0
        },
        events : {
          'onReady'       : youtube.onPlayerReady,
          'onStateChange' : youtube.onPlayerStateChange,
          'onError'       : youtube.onPlayerError
        }
      });
    },

    // プレーヤーが準備完了したときに呼び出される関数
    onPlayerReady : function(event){
      playerReady = true;
      youtubeApiReady = true;
      event.target.playVideo();
    },

    // プレーヤーの状態が変わったときに呼び出される関数
    onPlayerStateChange : function(event){
      // switch(event.data){
      //   case YT.PlayerState.PLAYING:
      //     $("#yt-loader").css('display', 'none'); // ローディングインジケーターを非表示
      //     break;
      // }
    },

    // プレーヤーでエラーが発生したときに呼び出される関数
    onPlayerError : function(event) {
      console.log("YouTube ERROR");
    }
  };



  // YouTube APIを読み込み、プレーヤーを初期化する
  function loadYouTubeAPI() {
    return new Promise(function(resolve, reject) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);

      // APIが読み込まれるまで待つ
      window.onYouTubeIframeAPIReady = resolve;
      tag.onerror = reject; // 読み込み失敗時の処理
    });
  }



  // --------------------------------------------------
  // 動画モーダル処理
  // --------------------------------------------------

  $.fn.youtube = function(action, index, list) {
    if (action === 'open') {

      if (playerReady) {
        player.destroy();
      }

      $('#yt-overlay').fadeIn();

      if(!youtubeApiReady) {
        loadYouTubeAPI()
          .then(function() {
            youtube.onYouTubePlayerAPIReady(index, list);
          })
          .catch(function(error) {
            console.error("YouTube APIの読み込みに失敗しました:", error);
          });
      } else {
        youtube.onYouTubePlayerAPIReady(index, list);
      }

    } else if (action === 'close') {
      player.destroy();
      $('#yt-overlay').fadeOut();
      playerReady = false;
    }

    return this;
  };

})(jQuery);