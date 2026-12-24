const ArgumentAlignment = require('./argument-alignment');
const ArgumentType = require('./argument-type');
const BlockType = require('./block-type');
const BlockShape = require('./block-shape');
const NotchShape = require('./notch-shape');
const ImageURI = require('./image-uri');
const MenuType = require('./menu-type');
const TargetType = require('./target-type');
const Cast = require('../util/cast');
const Clone = require('../util/clone');
const Color = require('../util/color');
const Timer = require('../util/timer');
const uid = require('../util/uid');
const xmlEscape = require('../util/xml-escape');
const external = require('./tw-external');

const Scratch = {
    ArgumentAlignment,
    ArgumentType,
    BlockType,
    BlockShape,
    NotchShape,
    ImageURI,
    MenuType,
    TargetType,
    Cast,
    Clone,
    Color,
    Timer,
    uid,
    xmlEscape,
    external
};

module.exports = Scratch;
