import ResMgr from "./ResMgr";
import Sound from "./Sound";

const {ccclass, property} = cc._decorator;

@ccclass
export default class LogoScene extends cc.Component {

    start (){
                  //加载资源
        ResMgr.Instance.LoadRes(() => {
            //加载音频资源
            Sound.Instance.loadSound(()=>{
                //设置音效
                Sound.Instance.setMusicVolume(1);
                Sound.Instance.setEffectVolume(1);
                //进行音效 播放
                  Sound.Instance.playEffect("logo");
                   Sound.Instance.playMusic("bgm0");

            //     //加载完成后进行场景切换 ，使用这个scheduleOnce是为了资源加载完后在计时
            //     this.scheduleOnce(() => {
            //     cc.director.loadScene("MenuScene");
            // }, 2.5);
            });
        });
        // 这个setTimeOut是立即开始，我们想实现资源加载完成后才开始
                setTimeout(() => {
            cc.director.loadScene("MenuScene");
        }, 2.5*2000);
    }


}  
