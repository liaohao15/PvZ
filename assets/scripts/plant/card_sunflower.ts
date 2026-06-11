import GameScene from "../GameScene";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {
    //声明变量
    graw:null | cc.Node = null;//用来存graw节点的
    grawSprite:null | cc.Sprite = null;//用来存graw节点的精灵组件
    timer:number = 0;//计时器
    coldTime:number = 5;//冷却时间

    plantStatic:null | cc.Node = null;//用来存放植物静态节点的
    plantAction:null | cc.Node = null;//用来存放植物动作节点的

    start () 
    {
        //获取graw节点
        this.graw = this.node.getChildByName("graw");
        //获取graw节点的精灵组件
        this.grawSprite = this.graw.getComponent(cc.Sprite);
        this.grawSprite.fillRange = 1;//修改graw节点的精灵组件的fillRange属性
        //获取植物静态节点
        this.plantStatic = GameScene.instance.node.getChildByName("SunFlowerUI");
        this.plantStatic.active = false;
        //获取植物动作节点
        this.plantAction = GameScene.instance.node.getChildByName("SunFlower");
         this.plantAction.active = false;
        //绑定触摸事件
        this.node.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    update (dt: any) 
    {
        if (this.timer >= this.coldTime) 
        {
            console.log("冷却完成，可以再次使用");
            this.timer = 0;
            this.grawSprite.fillRange = 1;
        }
        //dt是实际帧率的时间间隔，单位是秒
        this.timer += dt;
        this.grawSprite.fillRange = 1- this.timer / this.coldTime;
    }

//回调函数
    onTouchStart(event: any)
    {
         console.log("点击了卡牌");
        //显示植物UI体
        this.plantStatic.active = true;
        this.plantStatic.position = GameScene.instance.node.convertToNodeSpaceAR(event.getLocation()); //将触摸位置转换为节点空间坐标
    }

    onTouchMove(event: any)
    {
        this.plantStatic.position = GameScene.instance.node.convertToNodeSpaceAR(event.getLocation());
    }

    onTouchEnd(event:any)
    {
        this.plantStatic.active = false;
    }   
    onTouchCancel(event: any)
    {
        this.plantStatic.active = false;
        this.plantAction.active = true;
        //把用户在屏幕上点击 / 触摸的位置，转换成 GameScene 根节点本地坐标系下的坐标，然后把 plantAction 节点移动到这个位置。
        this.plantAction.position = GameScene.instance.node.convertToNodeSpaceAR(event.getLocation());
    }
}
