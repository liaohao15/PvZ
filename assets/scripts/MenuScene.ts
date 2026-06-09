import Sound from "./Sound";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MenuScene extends cc.Component {

    start () {
                  //进行背景音乐播放
                  Sound.Instance.playMusic("bgm1");
    }

    // update (dt) {}
}