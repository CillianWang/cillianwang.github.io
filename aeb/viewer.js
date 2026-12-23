'use strict';
const shots = {"PAD":{"title":"静止车靶","place":"开阔试验坪","brake":45,"key":57,"speed":[50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,49.7,48.8,47.5,46.0,44.6,43.1,41.7,40.2,38.8,37.3,35.9,34.4,33.0,31.5,30.1,28.6,27.2,25.7,24.3,22.8,21.4,19.9,18.5,17.0,15.6,14.1,12.7,11.2,9.8,8.3,6.9,5.4,4.0,2.5,1.2,0.3,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"acc":[-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-4.03,-8.05,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-10.06,-8.05,-4.03,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"LEAD":{"title":"前车制动","place":"多车道直路","brake":33,"key":49,"speed":[50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,49.6,49.0,48.0,47.1,46.2,45.3,44.4,43.4,42.5,41.6,40.7,39.7,38.8,37.9,37.0,36.1,35.1,34.2,33.3,32.4,31.5,30.5,29.6,28.7,27.8,26.8,25.9,25.0,24.1,23.2,22.2,21.3,20.4,19.5,18.5,17.6,16.7,15.8,14.9,13.9,13.0,12.1,11.2,10.3,9.3,8.4,7.5,6.6,5.6,4.7,3.8,2.9,2.0,1.0,0.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"acc":[-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-1.16,-3.49,-5.82,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-6.4,-5.82,-3.49,-1.16,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"CROSS":{"title":"车辆横穿","place":"十字路口","brake":46,"key":62,"speed":[40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,39.8,39.2,38.2,37.1,35.9,34.7,33.5,32.4,31.2,30.0,28.8,27.6,26.5,25.3,24.1,22.9,21.8,20.6,19.4,18.2,17.1,15.9,14.7,13.5,12.4,11.2,10.0,8.8,7.6,6.5,5.3,4.1,2.9,1.8,0.8,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"acc":[-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-2.6,-5.57,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-8.17,-5.57,-2.6,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"WALK":{"title":"行人横穿","place":"林间公路","brake":51,"key":64,"speed":[35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,35.0,34.9,34.4,33.5,32.4,31.2,30.1,29.0,27.9,26.8,25.7,24.6,23.5,22.4,21.2,20.1,19.0,17.9,16.8,15.7,14.6,13.5,12.4,11.2,10.1,9.0,7.9,6.8,5.7,4.6,3.5,2.4,1.3,0.5,0.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"acc":[-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-0.0,-2.1,-4.91,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.72,-7.01,-4.21,-1.4,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]}};
const calibration = {"50":[1157.144439451412,1484.1325010853245,1492.0920730160049,627.9690649452543,398.970703451143],"100":[2224.875484617426,771.8884418088252,776.0281675883934,633.7427825978343,380.2684299017094]};

const bodyMotion = {"PAD":[[0.037,0.946,0.0198],[0.0681,3.386,0.0467],[0.0243,5.212,0.035],[0.0532,5.247,0.0224],[0.0608,0.652,0.0405],[-0.0041,-1.6,0.0594],[-0.0596,-1.577,0.0343],[-0.1142,-2.841,-0.0213],[-0.0704,-1.468,-0.0574],[0.0414,-0.679,-0.0595],[0.0486,-2.823,-0.0498],[0.0398,-1.577,-0.0365],[0.0561,0.806,-0.0115],[0.0392,2.068,0.0134],[0.0294,5.46,0.0198],[-0.0457,5.425,0.0222],[-0.128,0.849,0.0469],[-0.0657,-1.958,0.0742],[0.0122,-4.918,0.0568],[0.0443,-6.302,-0.0031],[0.0646,-2.176,-0.0484],[0.033,0.785,-0.0489],[0.1038,5.383,-0.035],[0.0449,3.061,-0.0368],[-0.072,0.591,-0.0399],[-0.094,1.16,-0.0243],[-0.0743,2.479,-0.0001],[-0.0311,1.034,0.0209],[0.0636,-0.051,0.0474],[0.0639,-0.605,0.0739],[0.0213,-4.549,0.0665],[0.0598,-5.783,0.0172],[0.0423,-2.29,-0.0278],[-0.0298,0.227,-0.0305],[-0.0802,3.931,-0.0171],[-0.1122,6.823,-0.0308],[-0.0318,3.693,-0.0593],[0.0631,0.497,-0.0581],[0.0457,-1.267,-0.0219],[0.0441,-3.998,0.0168],[0.0524,-2.803,0.0422],[0.0302,-0.598,0.06],[0.0097,-1.735,0.0618],[-0.0798,-1.062,0.0349],[-0.1242,-0.063,0.0012],[-0.0921,-0.248,-0.0061],[-0.6165,3.138,0.0003],[-1.4447,5.462,-0.0192],[-2.2165,3.583,-0.0612],[-2.7861,1.867,-0.0819],[-3.0432,-0.729,-0.0587],[-3.0586,-5.14,-0.0139],[-3.0141,-6.677,0.0195],[-2.9418,-4.451,0.0324],[-2.813,-2.276,0.0363],[-2.6819,-0.873,0.0412],[-2.5953,1.474,0.045],[-2.5401,3.79,0.0425],[-2.5103,4.013,0.0341],[-2.5237,2.482,0.0246],[-2.5725,1.152,0.0183],[-2.6177,0.931,0.0149],[-2.6321,1.179,0.0116],[-2.6217,1.071,0.0054],[-2.6087,0.53,-0.0044],[-2.6074,-0.002,-0.0161],[-2.6173,-0.182,-0.0268],[-2.631,-0.032,-0.0344],[-2.6428,0.214,-0.0379],[-2.6507,0.344,-0.0373],[-2.6554,0.286,-0.0338],[-2.658,0.088,-0.0286],[-2.6591,-0.153,-0.0229],[-2.6588,-0.358,-0.0175],[-2.6572,-0.485,-0.0128],[-2.6544,-0.523,-0.009],[-2.6508,-0.487,-0.0061],[-2.6466,-0.395,-0.0039],[-2.6422,-0.266,-0.0022],[-2.6379,-0.125,-0.001],[-2.413,-0.032,-0.0002],[-1.6765,-0.0,-0.0],[-0.8214,-0.0,-0.0],[-0.1198,-0.0,-0.0],[0.312,-0.0,-0.0],[0.4777,-0.0,-0.0],[0.4484,-0.0,-0.0],[0.3154,-0.0,-0.0],[0.1575,-0.0,-0.0],[0.0265,-0.0,-0.0],[-0.0552,-0.0,-0.0],[-0.0876,-0.0,-0.0],[-0.0833,-0.0,-0.0],[-0.0593,-0.0,-0.0],[-0.0302,-0.0,-0.0],[-0.0057,-0.0,-0.0],[0.0097,-0.0,-0.0],[0.016,-0.0,-0.0],[0.0155,-0.0,-0.0],[0.0111,-0.0,-0.0],[0.0058,-0.0,-0.0],[0.0012,-0.0,-0.0],[-0.0017,-0.0,-0.0],[-0.0029,-0.0,-0.0],[-0.0029,-0.0,-0.0],[-0.0021,-0.0,-0.0],[-0.0011,-0.0,-0.0],[-0.0003,-0.0,-0.0],[0.0003,-0.0,-0.0],[0.0005,-0.0,-0.0],[0.0005,-0.0,-0.0],[0.0004,-0.0,-0.0],[0.0002,-0.0,-0.0],[0.0001,-0.0,-0.0]],"LEAD":[[0.107,2.26,0.0797],[0.1235,3.721,0.0802],[0.0416,6.544,0.0374],[-0.004,5.149,0.012],[-0.0516,-1.003,0.0199],[-0.0457,-3.951,0.0162],[-0.0438,-5.932,-0.0225],[-0.0976,-6.154,-0.0627],[-0.0291,-0.907,-0.0727],[0.0866,2.063,-0.0611],[0.108,2.033,-0.0388],[0.0863,3.417,0.0023],[-0.0051,1.86,0.0495],[-0.0622,0.538,0.0635],[-0.0226,2.856,0.0399],[-0.0577,1.69,0.0257],[-0.0918,-1.025,0.0439],[-0.0295,-2.248,0.0501],[0.0393,-5.925,0.0044],[0.1213,-6.198,-0.0593],[0.11,-1.024,-0.0826],[-0.0122,2.279,-0.0634],[-0.0388,5.525,-0.0384],[0.0021,9.411,-0.018],[-0.0222,5.337,0.0092],[-0.094,-2.996,0.0328],[-0.0657,-2.42,0.0367],[0.0295,-3.224,0.039],[0.1303,-2.806,0.0603],[0.0959,-0.648,0.0712],[0.0199,-1.934,0.0295],[-0.0231,-1.471,-0.0423],[-0.0632,0.218,-0.0767],[-0.0412,0.872,-0.0574],[-0.2786,4.781,-0.033],[-0.9006,6.491,-0.033],[-1.448,2.859,-0.0324],[-1.8625,-0.049,-0.0093],[-2.1634,-3.52,0.0219],[-2.298,-7.548,0.0441],[-2.3409,-6.212,0.0612],[-2.3001,-1.925,0.0756],[-2.1546,0.179,0.0709],[-2.0441,2.265,0.034],[-2.0355,4.812,-0.0182],[-2.0235,4.062,-0.052],[-1.9728,1.289,-0.0513],[-1.9354,0.833,-0.0331],[-1.9058,1.859,-0.0253],[-1.8752,1.261,-0.0385],[-1.898,-0.084,-0.0584],[-1.9853,-0.022,-0.0623],[-2.0555,0.224,-0.0433],[-2.0611,-1.429,-0.0106],[-2.0402,-4.077,0.0208],[-2.04,-5.258,0.0416],[-2.0553,-4.371,0.0512],[-2.0603,-2.851,0.0541],[-2.0527,-1.806,0.0537],[-2.0463,-0.884,0.0508],[-2.0425,0.679,0.0441],[-2.0277,2.783,0.0331],[-1.9944,4.513,0.0192],[-1.9533,5.086,0.0053],[-1.9242,4.49,-0.0056],[-1.9192,3.322,-0.012],[-1.9354,2.213,-0.0138],[-1.961,1.443,-0.0125],[-1.9846,0.931,-0.0101],[-2.0005,0.466,-0.0083],[-2.0093,-0.086,-0.008],[-2.0141,-0.708,-0.0095],[-2.0176,-1.289,-0.0123],[-2.0209,-1.71,-0.0157],[-2.0238,-1.909,-0.0189],[-2.0258,-1.893,-0.0214],[-2.0263,-1.718,-0.0228],[-2.0255,-1.455,-0.023],[-2.0236,-1.168,-0.0222],[-2.0211,-0.901,-0.0207],[-2.0186,-0.677,-0.0185],[-2.0162,-0.501,-0.0161],[-2.0142,-0.368,-0.0135],[-2.0125,-0.269,-0.011],[-2.0111,-0.195,-0.0086],[-2.0098,-0.137,-0.0063],[-2.0087,-0.088,-0.0042],[-2.0077,-0.046,-0.0022],[-1.9861,-0.016,-0.0008],[-1.5865,-0.002,-0.0001],[-0.9468,-0.0,-0.0],[-0.3358,-0.0,-0.0],[0.1004,-0.0,-0.0],[0.3234,-0.0,-0.0],[0.3669,-0.0,-0.0],[0.2966,-0.0,-0.0],[0.1795,-0.0,-0.0],[0.066,-0.0,-0.0],[-0.0159,-0.0,-0.0],[-0.0586,-0.0,-0.0],[-0.0678,-0.0,-0.0],[-0.0554,-0.0,-0.0],[-0.034,-0.0,-0.0],[-0.0129,-0.0,-0.0],[0.0025,-0.0,-0.0],[0.0106,-0.0,-0.0],[0.0125,-0.0,-0.0],[0.0104,-0.0,-0.0],[0.0064,-0.0,-0.0],[0.0025,-0.0,-0.0],[-0.0004,-0.0,-0.0],[-0.0019,-0.0,-0.0],[-0.0023,-0.0,-0.0],[-0.0019,-0.0,-0.0]],"CROSS":[[0.0794,1.2,0.093],[0.0639,-0.56,0.0568],[0.0348,0.806,0.0049],[-0.0119,1.407,-0.0302],[-0.1029,-0.826,-0.04],[-0.148,-2.396,-0.0404],[-0.0765,-2.646,-0.0458],[0.0116,-4.474,-0.0527],[0.0339,-5.975,-0.0502],[0.0444,-3.159,-0.0379],[0.0625,1.521,-0.026],[0.0521,3.919,-0.0166],[0.0512,5.498,0.0022],[0.074,7.291,0.0397],[0.029,5.667,0.0816],[-0.0844,0.535,0.0972],[-0.1352,-2.866,0.0709],[-0.0955,-3.471,0.0222],[-0.0449,-4.476,-0.0128],[0.0083,-4.816,-0.0175],[0.0661,-2.041,-0.0094],[0.0654,0.515,-0.0158],[0.029,-0.241,-0.0417],[0.0515,-0.92,-0.0673],[0.0909,0.765,-0.072],[0.0446,1.714,-0.0557],[-0.0441,1.503,-0.0315],[-0.0937,3.409,-0.0056],[-0.1169,5.803,0.0258],[-0.1017,4.224,0.0602],[-0.012,0.323,0.0806],[0.0681,-2.061,0.0709],[0.1261,-0.022,0.0382],[0.0394,-6.773,0.011],[0.0252,-9.216,0.0089],[0.0696,-3.075,0.0201],[0.0643,2.218,0.0138],[0.0171,3.07,-0.0233],[-0.0558,4.284,-0.07],[-0.1343,5.712,-0.0923],[-0.129,3.523,-0.0777],[-0.0328,0.231,-0.043],[0.035,-0.051,-0.0116],[0.0417,0.317,0.01],[0.054,-1.088,0.0291],[0.0643,-1.553,0.0476],[0.0223,-0.729,0.0558],[-0.4558,-2.224,0.0487],[-1.22,-4.993,0.0372],[-2.0235,-4.786,0.0358],[-2.6525,-2.187,0.0429],[-2.9547,-0.261,0.0413],[-2.9649,1.186,0.0182],[-2.8298,3.735,-0.0208],[-2.6521,6.334,-0.0584],[-2.4788,6.74,-0.0785],[-2.3498,4.78,-0.0762],[-2.2946,2.239,-0.0584],[-2.3038,0.514,-0.0361],[-2.3376,-0.48,-0.0182],[-2.3627,-1.449,-0.008],[-2.3728,-2.618,-0.0042],[-2.3792,-3.588,-0.0035],[-2.3923,-3.888,-0.0028],[-2.4126,-3.428,-0.0008],[-2.4336,-2.503,0.0027],[-2.4497,-1.528,0.0069],[-2.4586,-0.786,0.0108],[-2.4619,-0.359,0.0139],[-2.4619,-0.183,0.0158],[-2.4606,-0.143,0.0166],[-2.4589,-0.144,0.0164],[-2.4569,-0.135,0.0156],[-2.4544,-0.103,0.0143],[-2.4513,-0.057,0.0126],[-2.4476,-0.012,0.0108],[-2.4436,0.023,0.0089],[-2.4395,0.041,0.007],[-2.4355,0.043,0.005],[-2.4317,0.031,0.003],[-2.4286,0.015,0.0013],[-2.1558,0.003,0.0003],[-1.4451,0.0,0.0],[-0.6645,0.0,0.0],[-0.0462,0.0,0.0],[0.3189,0.0,0.0],[0.4448,0.0,0.0],[0.4013,0.0,0.0],[0.2723,0.0,0.0],[0.128,0.0,0.0],[0.0124,0.0,0.0],[-0.0569,0.0,0.0],[-0.0817,0.0,0.0],[-0.0747,0.0,0.0],[-0.0513,0.0,0.0],[-0.0246,0.0,0.0],[-0.003,0.0,0.0],[0.0101,0.0,0.0],[0.015,0.0,0.0],[0.0139,0.0,0.0],[0.0097,0.0,0.0],[0.0047,0.0,0.0],[0.0007,0.0,0.0],[-0.0018,0.0,0.0],[-0.0028,0.0,0.0],[-0.0026,0.0,0.0],[-0.0018,0.0,0.0],[-0.0009,0.0,0.0],[-0.0002,0.0,0.0],[0.0003,0.0,0.0],[0.0005,0.0,0.0],[0.0005,0.0,0.0],[0.0003,0.0,0.0],[0.0002,0.0,0.0]],"WALK":[[-0.0051,-1.217,0.0537],[-0.0459,-4.234,0.0081],[-0.0328,-4.084,-0.0371],[-0.0188,-3.669,-0.0649],[-0.0657,-4.205,-0.0739],[-0.1242,-3.431,-0.0731],[-0.1075,-0.796,-0.0686],[-0.0281,0.57,-0.0581],[0.0429,-0.775,-0.037],[0.092,-1.793,-0.009],[0.1315,-0.106,0.0137],[0.1235,2.206,0.0214],[0.0458,2.852,0.0189],[-0.029,3.383,0.0223],[-0.0315,5.44,0.044],[-0.0075,6.552,0.0773],[-0.0329,3.839,0.099],[-0.0855,-0.874,0.0878],[-0.1013,-3.896,0.0434],[-0.0835,-5.265,-0.012],[-0.0575,-7.02,-0.051],[0.0025,-7.976,-0.062],[0.1015,-5.314,-0.0546],[0.1581,-0.222,-0.0471],[0.1134,3.124,-0.0486],[0.0312,3.783,-0.0534],[-0.004,4.375,-0.0506],[-0.0079,5.375,-0.0368],[-0.0304,4.286,-0.0182],[-0.0553,1.087,-0.0017],[-0.0581,-0.66,0.0145],[-0.0717,0.381,0.0378],[-0.1059,1.159,0.0695],[-0.0904,-0.298,0.0967],[0.0102,-1.817,0.0998],[0.1133,-1.757,0.0699],[0.1346,-2.266,0.0201],[0.0999,-4.815,-0.0228],[0.1194,-3.236,-0.0388],[0.0899,-0.471,-0.031],[-0.0374,-0.908,-0.0205],[-0.0922,-0.292,-0.027],[-0.0414,3.226,-0.051],[-0.0152,7.776,-0.075],[-0.0777,9.403,-0.08],[-0.1296,6.273,-0.0611],[-0.082,1.302,-0.0291],[0.0146,-1.598,0.0027],[0.0802,-2.703,0.0293],[0.1153,-4.583,0.0533],[0.1314,-6.51,0.0751],[0.0864,-5.387,0.0861],[-0.3939,-1.771,0.0759],[-1.1602,0.323,0.0469],[-1.8599,-0.116,0.0156],[-2.3696,-0.547,-0.0025],[-2.6749,0.37,-0.0041],[-2.7822,1.4,0.0022],[-2.7268,1.338,0.0047],[-2.5839,0.733,-0.0036],[-2.4322,0.829,-0.0214],[-2.3143,1.931,-0.0422],[-2.2354,3.237,-0.0584],[-2.187,3.816,-0.0653],[-2.164,3.404,-0.0624],[-2.1654,2.391,-0.0522],[-2.1873,1.334,-0.0384],[-2.2206,0.557,-0.0244],[-2.2542,0.078,-0.0123],[-2.2798,-0.248,-0.0031],[-2.2945,-0.56,0.0031],[-2.2999,-0.911,0.0069],[-2.2994,-1.271,0.009],[-2.2968,-1.577,0.0098],[-2.2944,-1.776,0.0099],[-2.2931,-1.845,0.0096],[-2.293,-1.79,0.0089],[-2.2935,-1.637,0.008],[-2.2941,-1.416,0.007],[-2.2944,-1.157,0.0058],[-2.2944,-0.879,0.0045],[-2.2939,-0.596,0.0031],[-2.2931,-0.318,0.0017],[-2.2685,-0.114,0.0006],[-1.812,-0.013,0.0001],[-1.0813,-0.0,0.0],[-0.3834,-0.0,0.0],[0.1147,-0.0,0.0],[0.3695,-0.0,0.0],[0.4191,-0.0,0.0],[0.3388,-0.0,0.0],[0.205,-0.0,0.0],[0.0754,-0.0,0.0],[-0.0182,-0.0,0.0],[-0.067,-0.0,0.0],[-0.0774,-0.0,0.0],[-0.0633,-0.0,0.0],[-0.0388,-0.0,0.0],[-0.0148,-0.0,0.0],[0.0028,-0.0,0.0],[0.0121,-0.0,0.0],[0.0143,-0.0,0.0],[0.0118,-0.0,0.0],[0.0073,-0.0,0.0],[0.0029,-0.0,0.0],[-0.0004,-0.0,0.0],[-0.0022,-0.0,0.0],[-0.0026,-0.0,0.0],[-0.0022,-0.0,0.0],[-0.0014,-0.0,0.0],[-0.0006,-0.0,0.0],[0.0001,-0.0,0.0],[0.0004,-0.0,0.0],[0.0005,-0.0,0.0]]};

const $ = id => document.getElementById(id);
const rgb=$('rgb'), plot=$('plot'), desk=$('desk'), slider=$('seek');
const tags=Object.keys(shots), fps=25, last=113;
const pad = (n,w=4) => String(n).padStart(w,'0');
const clamp = i=>Math.max(0,Math.min(last,Math.round(i)));
const h=location.hash.slice(1).split('/');
let tag=tags.includes(h[0])?h[0]:'CROSS';
let phase=h[1]==='Sun'&&tag==='PAD'?'Sun':h[1]==='Night'?'Night':'Day', fov=h[2]==='50'?'50':'100', view=h[3]==='F'?'F':'BEV';
let refNo="008";
let frame=/^\d+$/.test(h[4])?clamp(Number(h[4])):shots[tag].key;
let active=false, loading=false, wantPlay=false, run=0, callback, solo=false;
const known=new Map(), angle=()=>view==='BEV'?'BEV':'F'+fov;
const plots=new Map(), pending=new Map();
const current=()=>tag+'_'+phase+'_'+fov;
const file=i=>plots.has(tag)?'data:image/webp;base64,'+plots.get(tag)[angle()][i]:'';
function loadPlots(t){
 if(plots.has(t)||pending.has(t))return;
 const s=document.createElement('script');
 s.async=true;
 s.onload=()=>{
  pending.delete(t);s.remove();
  if(t===tag&&plots.has(t))display(frame,true);
 };
 s.onerror=()=>{
  pending.delete(t);s.remove();
  if(t===tag && !solo)fault('轨迹载入失败，请刷新网页或切换场景重试。');
 };
 pending.set(t,s);
 s.src=t+'-plots.js';document.head.append(s);
}
function preload(i){
 const wants=new Set();
 for(let n=1;n<=6;n++){
  const j=(i+n)%(last+1),k=tag+angle()+j;
  wants.add(k);
  if(!known.has(k)){const im=new Image();im.src=file(j);known.set(k,im)}
 }
 for(const k of known.keys())if(!wants.has(k))known.delete(k);
}
function showPlot(i){
 if(!plots.has(tag))loadPlots(tag);
 const src=file(i);
 $('pngLink').setAttribute('aria-disabled',String(!src));
 if(solo)return;
 if(!src){
  plot.style.visibility='hidden';plot.parentElement.classList.add('fetching');
  return;
 }
 plot.parentElement.classList.remove('fetching');plot.style.visibility='';
 if(plot.getAttribute('src')!==src)plot.src=src;
 preload(i);
}
$('pngLink').onclick=async e=>{
 e.preventDefault();
 const src=file(frame),name=tag+'_'+angle()+'_'+pad(frame)+'.png';
 if(!src){loadPlots(tag);return}
 const im=new Image();im.src=src;await im.decode();
 const sheet=document.createElement('canvas');
 sheet.width=im.naturalWidth;sheet.height=im.naturalHeight;
 sheet.getContext('2d').drawImage(im,0,0);
 const a=document.createElement('a');
 a.href=sheet.toDataURL('image/png');a.download=name;a.click();
};
function display(i,force=false) {
 i=clamp(i);
 if(!force&&frame===i)return;
 frame=i;
 const d=shots[tag];
 showPlot(i);
 const out=!solo&&tag==='CROSS'&&angle()==='F50'&&i>=98;
 $('visibility').hidden=!out;
 $('count').textContent=pad(i)+' / 0113';
 $('sec').textContent=(i/fps).toFixed(2);
 $('speed').textContent=d.speed[i].toFixed(1);
 $('accel').textContent=d.acc[i].toFixed(2);
 const [pitch,heave,roll]=bodyMotion[tag][i];
 $('pitch').textContent=(pitch>0?'+':'')+pitch.toFixed(2)+'°';
 $('dive').title='车身起伏 '+heave.toFixed(1)+' mm · 侧倾 '+roll.toFixed(2)+'° · 点击跳到点头峰值';
 $('status').textContent=d.speed[i]===0?'已停车':i>=d.brake?'制动中':'';
 slider.value=i;slider.style.setProperty('--progress',i/last*100+'%');
}
function stateButton(id,v) {
 for(const b of $(id).querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.value===v));
}
function viewState(){
 desk.classList.toggle('projection',view==='F');
 desk.classList.toggle('solo',solo);
 $('solo').textContent=solo?'显示轨迹':'仅相机';$('solo').setAttribute('aria-pressed',String(solo));
 stateButton('view',view);
 $('vectorLink').href=tag+'_'+angle()+'.svg';
 $('vectorLink').title='透明轨迹样帧 '+pad(shots[tag].key);
 $('trackLink').href=tag+'_'+angle()+'.mp4';
 display(frame,true);
}
function compare(){
 const [width,fx,fy,cx,cy]=calibration[fov];
 const ref='Veh01_20230208_105703_'+refNo+'_0000.png';
 $('reference').href=ref;
 $('example').href=current()+'.png';
 $('real').style.width=(2896/width*100)+'%';
 $('real').src=ref;
 $('sample').src=$('example').getAttribute('href');
 $('refAngle').textContent=fov+'°';
 $('realCaption').textContent='实拍 · Pandar128 / Veh01 · '+refNo;
 $('simCaption').textContent='仿真 · '+shots[tag].title+' · '+(phase==='Day'?'阴天':phase==='Sun'?'逆光':'无路灯夜间')+' · 样帧 '+pad(shots[tag].key);
 $('optics').textContent='原图 2896 × 1876 px　裁切 '+width.toFixed(2)+' × '+(width*9/16).toFixed(2)+' px　输出 1280 × 720 px　焦距 ('+fx.toFixed(2)+', '+fy.toFixed(2)+') px　主点 ('+cx.toFixed(2)+', '+cy.toFixed(2)+') px';
 stateButton('capture',refNo);
}
$('notes').ontoggle=()=>{if($('notes').open)compare()};
for(const b of $('capture').querySelectorAll('button'))b.onclick=()=>{refNo=b.dataset.value;compare()};
function updateScene() {
 if($('notes').open)compare();
 const d=shots[tag],src=current();
 $('title').textContent=d.title;$('number').textContent=pad(tags.indexOf(tag)+1,2);
 $('place').textContent=d.place;
 $('brake').style.left='calc('+d.brake/last*100+'% + '+(5.5-13*d.brake/last)+'px)';
 $('brake').title='开始制动 '+(d.brake/fps).toFixed(2)+' s';
 stateButton('fov',fov);stateButton('phase',phase);stateButton('cases',tag);
 $('videoLink').href=src+'.mp4';
 $('stillLink').href=src+'.png';
 $('stillLink').title='相机样帧 '+pad(d.key);
 $('dataLink').href=tag+'.json';
 viewState();
}
function playback(playing){
 active=playing;
 $('playIcon').setAttribute('href',playing?'#i-pause':'#i-play');
 $('play').setAttribute('aria-label',playing?'暂停':'播放');
}
function sync() {
 if(!rgb.requestVideoFrameCallback)return;
 const generation=run;
 function presented(t,data) {
  if(generation!==run)return;
  if(!loading&&!rgb.seeking&&!rgb.paused) display(data.mediaTime*fps);
  callback=rgb.requestVideoFrameCallback(presented);
 }
 callback=rgb.requestVideoFrameCallback(presented);
}
function start(){
 wantPlay=true;
 if(!loading)rgb.play().catch(e=>{if(e.name!=='AbortError'){wantPlay=false;playback(false)}});
}
function stop(){wantPlay=false;rgb.pause();playback(false)}
function toggle(){if(active||wantPlay)stop();else start()}
function seek(i){
 stop();display(i,true);
 if(!loading&&rgb.readyState>=1)rgb.currentTime=(frame+.055)/fps;
}
function loadScene(){
 const generation=++run;let attempts=0;
 loading=true;rgb.pause();
 if(callback!==undefined&&rgb.cancelVideoFrameCallback)rgb.cancelVideoFrameCallback(callback);
 $('fault').hidden=true;
 updateScene();
 rgb.poster=phase==='Day'&&fov==='100'?tag+'-thumb.jpg':$('stillLink').getAttribute('href');
 rgb.onloadedmetadata=()=>{
  if(generation!==run)return;
  rgb.playbackRate=Number($('rate').value);
  rgb.currentTime=(frame+.055)/fps;
 };
 rgb.onseeked=()=>{
  if(generation!==run||rgb.seeking)return;
  if(loading){
   if(Math.floor(rgb.currentTime*fps+1e-5)!==frame){
    if(++attempts>=4){
     if(!rgb.seekable.length||rgb.seekable.end(0)<(frame+.055)/fps){
      loading=false;display(clamp(rgb.currentTime*fps),true);sync();if(wantPlay)start();return;
     }
     loading=false;fault('浏览器无法定位到目标帧，请刷新重试。');return;
    }
    rgb.currentTime=(frame+.055)/fps;return;
   }
   loading=false;sync();display(frame,true);
   if(wantPlay)start();
  }
 };
 rgb.src=$('videoLink').getAttribute('href');rgb.load();
}
function fault(text){stop();$('fault').textContent=text;$('fault').hidden=false}
rgb.onerror=()=>fault('未能读取相机视频，请检查网络与 H.264 播放支持。');
plot.onerror=()=>fault('未能读取轨迹图，请刷新后重试。');
rgb.onplaying=()=>playback(true);rgb.onpause=()=>playback(false);
if(!rgb.requestVideoFrameCallback){
 const tick=()=>{if(active&&!loading&&!rgb.seeking)display(Math.floor(rgb.currentTime*fps));requestAnimationFrame(tick)};
 tick();
}
function changePhase(v){if(v!==phase){if(v==='Sun')tag='PAD';phase=v;loadScene()}}
function changeFov(v){if(v!==fov){fov=v;loadScene()}}
function changeView(v){view=v;solo=false;viewState()}
for(const [id,fun] of [['phase',changePhase],['fov',changeFov],['view',changeView]]){
 for(const b of $(id).querySelectorAll('button'))b.onclick=()=>fun(b.dataset.value);
}
for(const name of tags){
 const d=shots[name],b=document.createElement('button'),im=new Image();
 b.dataset.value=name;im.alt='';im.src=name+'-thumb.jpg';b.append(im);
 const desc=document.createElement('span'),title=document.createElement('strong'),small=document.createElement('small');
 title.textContent=d.title;small.textContent=d.place+' · '+d.speed[0]+' km/h';desc.append(title,small);b.append(desc);
 b.onclick=()=>{if(tag===name)return;tag=name;if(phase==='Sun')phase='Day';frame=d.key;loadScene()};
 $('cases').append(b);
}
$('solo').onclick=()=>{solo=!solo;viewState()};
$('play').onclick=toggle;rgb.onclick=toggle;
$('prev').onclick=()=>seek(frame-1);$('next').onclick=()=>seek(frame+1);
$('key').onclick=()=>seek(shots[tag].key);
$('rate').onchange=()=>{rgb.playbackRate=Number($('rate').value)};
slider.oninput=()=>seek(Number(slider.value));
$('dive').onclick=()=>{
 const data=bodyMotion[tag].map(row=>row[0]);seek(data.indexOf(Math.min(...data)));
};
const film=$('neuralFilm');
$('neural').ontoggle=()=>{if($('neural').open){stop();film.play().catch(()=>{})}else film.pause()};
rgb.addEventListener('play',()=>film.pause());
film.addEventListener('play',()=>stop());
const side=$('side');
const motions=bodyMotion.PAD;
const rideLines=[['graphPitch',0,21,21],['graphHeave',1,48,5]].map(([id,axis,zero,gain])=>{
 const svg=$(id);
 const path=motions.map((row,i)=>[4*i,zero-row[axis]*gain]);
 const brake=shots.PAD.brake*4;
 svg.innerHTML='<path class="zero" d="M0 '+zero+'H452"/><path class="marker" d="M'+brake+' 0V96"/>'+
  '<path class="curve" d="M'+path.map(p=>p.join(',')).join(' L')+'"/><path class="cursor"/><circle r="4"/>';
 svg.onclick=e=>{const rect=svg.getBoundingClientRect();jumpSide((e.clientX-rect.left)*last/rect.width)};
 return i=>{
  const [x,y]=path[i];svg.querySelector('.cursor').setAttribute('d','M'+x+' 0V96');
  const dot=svg.querySelector('circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);
 };
});
function sideRead(i){
 i=clamp(i);const [a,z]=motions[i];
 $('sideTime').textContent=(i/fps).toFixed(2)+' s';
 $('dAngle').textContent=a.toFixed(2)+'°';$('dHeave').textContent=z.toFixed(1)+' mm';
 for(const update of rideLines)update(i);
}
function jumpSide(i){side.pause();i=clamp(i);side.currentTime=(i+.055)/fps;sideRead(i)}
sideRead(0);
$('rideView').ontoggle=()=>{if($('rideView').open){stop();film.pause();side.play().catch(()=>{})}else side.pause()};
side.onplay=()=>{stop();film.pause()};
rgb.addEventListener('play',()=>side.pause());
film.addEventListener('play',()=>side.pause());
for(const b of document.querySelectorAll('.events button'))b.onclick=()=>jumpSide(Number(b.dataset.frame));
if(side.requestVideoFrameCallback){
 function stamp(t,data){sideRead(data.mediaTime*fps);side.requestVideoFrameCallback(stamp)}
 side.requestVideoFrameCallback(stamp)
}else side.ontimeupdate=()=>sideRead(Math.floor(side.currentTime*fps));
side.onseeked=()=>sideRead(Math.floor(side.currentTime*fps));
const glassView=$('glassView');
function selectVersion(version){
 $('before').hidden=version==='after';$('after').hidden=version==='before';
 $('pair').classList.toggle('single',version!=='both');
 stateButton('versions',version);
}
function showPair(){
 $('pairCaption').textContent='静止车靶 · '+fov+'° · 样帧 '+pad(shots.PAD.key);
 for(const [id,sun] of [['old','Day'],['new','Sun']]){
  const path='PAD_'+sun+'_'+fov+'.png';$(id).src=path;$(id+'Link').href=path;
 }
}
function openGlass(){
 stop();film.pause();side.pause();showPair();selectVersion('both');glassView.showModal();
}
$('glassBtn').onclick=openGlass;
$('dismiss').onclick=()=>glassView.close();
for(const b of $('versions').querySelectorAll('button'))b.onclick=()=>selectVersion(b.dataset.value);
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(glassView.open){
  const action={KeyB:()=>glassView.close(),ArrowLeft:()=>selectVersion('before'),ArrowRight:()=>selectVersion('after'),
   KeyF:()=>{changeFov(fov==='100'?'50':'100');showPair()}}[e.code];
  if(action){e.preventDefault();action()}return;
 }
 if(e.target===film||e.target===side)return;
 if(e.code==='KeyB'){e.preventDefault();openGlass();return}
 if(e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='SELECT')return;
 const fn={Space:toggle,ArrowLeft:()=>seek(frame-1),ArrowRight:()=>seek(frame+1),KeyF:()=>changeFov(fov==='100'?'50':'100'),KeyN:()=>changePhase(phase==='Day'?'Night':'Day'),KeyV:()=>changeView(view==='BEV'?'F':'BEV')}[e.code];
 if(fn){e.preventDefault();fn()}
});
loadScene();
