import Sound from "./Sound";

const {ccclass, property} = cc._decorator;

@ccclass
export default class GameScene extends cc.Component {
    //实现 单例模式
    public static instance: GameScene = null;//声明一个类型为GameScene的公共变量
    onLoad(): void {
        GameScene.instance = this;//实例化
    }

    start () 
    {
          Sound.Instance.playMusic("bgm2");
    }
    // update (dt) {}
}
