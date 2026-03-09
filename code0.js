gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDLizardButtonObjects1= [];
gdjs.Untitled_32sceneCode.GDLizardButtonObjects2= [];


gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LizardButton"), gdjs.Untitled_32sceneCode.GDLizardButtonObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Untitled_32sceneCode.GDLizardButtonObjects1.length !== 0 ? gdjs.Untitled_32sceneCode.GDLizardButtonObjects1[0] : null), true, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("LizardButton"), gdjs.Untitled_32sceneCode.GDLizardButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDLizardButtonObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDLizardButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDLizardButtonObjects1[k] = gdjs.Untitled_32sceneCode.GDLizardButtonObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDLizardButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "ScreenRecording_03-06-2026 12-30-33_1.MP4", false, 100, 1);
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDLizardButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLizardButtonObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);
gdjs.Untitled_32sceneCode.GDLizardButtonObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDLizardButtonObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
