import Sound from "./Sound";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MenuScene extends cc.Component {
    mnyxBtn:null | cc.Node = null;

    start () 
    {
            //进行背景音乐播放
            Sound.Instance.playMusic("bgm1");

            this.mnyxBtn = this.node.getChildByName("mnyx");
            this.mnyxBtn.on("click", this. mnyxCallBack, this);
    }

    // update (dt) {}

    mxmsCallBack(event:any,str:string )
    {
        if(str == "mxms")
        {
            cc.director.loadScene("GameScene");
        }
    }

    bangzhuCallBack(event:any,str:string )
    {
        if(str == "bangzhu")
        {
            let isAct = this.node.getChildByName("bangzhuUI").active;
            this.node.getChildByName("bangzhuUI").active = !isAct;
        }
    }
    
    mnyxCallBack()
    {
        cc.director.loadScene("GameScene");
    }

}