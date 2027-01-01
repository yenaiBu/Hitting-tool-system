<template>
    <div class="weather-page">
        <p class="wp-eyebrow">WEATHER CENTER · 通勤天气</p>
        <h1>天气查询</h1>
        <p class="wp-sub">选择城市，查看实时天气，为通勤添一件衣服</p>
        <!-- 选择框部分 -->
        <el-row :gutter="20" type="flex"  justify="center">
            <el-col :span="6">
                省份：<el-select v-model="provinceId"  placeholder="请选择省份" @change="getCityByProvinceId">
                    <el-option
                        v-for="province in provinceList"
                        :key="province.id"
                        :label="province.cityName"
                        :value="province.id"
                    ></el-option>
                </el-select>
            </el-col>
            <el-col :span="6">
                城市：<el-select v-model="cityId"  placeholder="请选择城市">
                    <el-option
                        v-for="city in cityList"
                        :key="city.id"
                        :label="city.cityName"
                        :value="city.cityId"
                    ></el-option>
                </el-select>
            </el-col>
            <el-col :span="1">
                <el-button type="success" @click="selectweather">查询</el-button>
            </el-col>
        </el-row>
        <!-- 展示天气信息部分 -->
        <div v-show="weatherInfo.weather != null">
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    天气：
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.weather }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    最低温度:
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.lowest }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    最高温度：
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.highest }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    实时温度:
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.real }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    空气质量:
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.quality }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    风向:
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.wind }}
                </el-col>
            </el-row>
            <el-row type="flex"  justify="center" style="margin-top:20px">
                <el-col :span="2" align="left">
                    风力:
                </el-col>
                <el-col :span="1" align="left">
                    {{ weatherInfo.windsc }}
                </el-col>
            </el-row>
        </div>
    </div>
</template>
<script>
export default {
    name:'weather',
    data(){
        return {
            provinceId:undefined,       // 省份id
            cityId:undefined,           // 城市id
            provinceList:[],            // 所有的省份信息集合
            cityList:[],                // 省份对应的城市集合列表
            weatherInfo:{},             // 天气信息对象
        }
    },
    created(){
        // this 代表调用的是我们 Vue 中自己的方法
        this.getProvinces();
    },
    methods:{
        // 查询所有省份信息。
        getProvinces(){
            // 使用 axios 发送异步请求。查询所有省份信息
            this.$axios.get(
                '/provincecity/listprovinces'       // 请求地址
            ).then(resp => {
                // .then 发送请求成功并服务器成功给与了响应
                // resp 服务器返回的数据。
                // console.log(resp.data)   // 将返回的信息打印到控制台上
                if(resp.data.state == "OK"){  // 成功返回了
                    this.provinceList = resp.data.result
                }
            })
            
        },
        // 根据省份 ID 查询对应的城市列表
        getCityByProvinceId(){
            // 重置省份
            this.cityList = [];
            this.cityId = undefined;
            // 使用 axios 携带 省份 id 为参数。发送异步请求
            this.$axios.get(
                '/provincecity/listcitybyprovinceid?provinceId=' + this.provinceId
            ).then(resp => {
                // console.log(resp);
                if(resp.data.state == "OK"){
                    this.cityList = resp.data.result;     
                }
            })
        },
        // 点击查询后，携带 城市 id，查询对应城市的天气信息
        selectweather(){
            // 异步请求
            this.$axios.get(
                "/weather/selectweather",   // 请求地址
                {
                    params:{
                        cityId:this.cityId      // 携带的城市id参数
                    }
                }
            ).then(resp => {
                // console.log(resp)
                if(resp.data.msg == "success"){
                    this.weatherInfo = resp.data.result;
                    console.log(this.weatherInfo)
                    // 将查询结果写入本地缓存，返回主页后由主页呈现
                    const city = this.cityList.find(c => c.cityId === this.cityId)
                    localStorage.setItem('zen_weather', JSON.stringify({
                        cityId: this.cityId,
                        cityName: city ? city.cityName : (resp.data.result.city || ''),
                        info: resp.data.result
                    }))
                    this.$message.success('查询成功，正在返回主页…')
                    setTimeout(() => { this.$router.push('/') }, 600)
                } else {
                    this.$message.warning('未查询到该城市天气，请更换城市')
                }
            })
        }
    }
}
</script>

<style scoped>
.weather-page {
  position: relative;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 50% -10%, rgba(34, 233, 255, .22), transparent 60%),
    radial-gradient(760px 460px at 100% 90%, rgba(125, 255, 178, .1), transparent 62%),
    linear-gradient(180deg, rgba(5, 7, 15, 0), rgba(5, 7, 15, .3));
}
.wp-eyebrow {
  margin: 0 0 14px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .28em;
  color: var(--cyan);
}
.weather-page h1 {
  margin: 0;
  font-size: clamp(34px, 5.4vw, 52px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2fbff;
  text-shadow: 0 0 26px rgba(34, 233, 255, .28);
}
.wp-sub {
  margin: 14px 0 36px;
  font-size: 14px;
  letter-spacing: .16em;
  color: var(--muted);
}
.weather-page /deep/ .el-row {
  max-width: 1040px;
  margin-left: auto !important;
  margin-right: auto !important;
}
.weather-page /deep/ .el-col {
  color: var(--muted);
  font-size: 13px;
  letter-spacing: .08em;
}
.weather-page /deep/ .el-select {
  width: 100%;
  margin-top: 6px;
}
.weather-page /deep/ .el-input__inner {
  background: rgba(12, 18, 32, .88);
  border: 1px solid rgba(34, 233, 255, .28);
  border-radius: 5px;
  color: #eafcff;
  font-size: 14px;
}
.weather-page /deep/ .el-input__inner:focus,
.weather-page /deep/ .el-input.is-focus .el-input__inner {
  border-color: var(--cyan);
  box-shadow: 0 0 16px rgba(34, 233, 255, .18);
}
.weather-page /deep/ .el-select .el-input .el-select__caret {
  color: var(--cyan);
}
.weather-page /deep/ .el-select-dropdown {
  background: #0c1220;
  border: 1px solid rgba(34, 233, 255, .3);
}
.weather-page /deep/ .el-select-dropdown__item {
  color: #d8ecf5;
}
.weather-page /deep/ .el-select-dropdown__item.hover,
.weather-page /deep/ .el-select-dropdown__item:hover {
  background: rgba(34, 233, 255, .12);
  color: var(--cyan);
}
.weather-page /deep/ .el-select-dropdown__item.selected {
  color: var(--green);
}
.weather-page /deep/ .el-button--success {
  margin-top: 22px;
  padding: 10px 22px;
  background: linear-gradient(90deg, rgba(34, 233, 255, .18), rgba(125, 255, 178, .16));
  border: 1px solid var(--cyan);
  color: #eafcff;
  letter-spacing: .16em;
  border-radius: 5px;
  box-shadow: none;
}
.weather-page /deep/ .el-button--success:hover,
.weather-page /deep/ .el-button--success:focus {
  background: linear-gradient(90deg, rgba(34, 233, 255, .3), rgba(125, 255, 178, .24));
  border-color: var(--cyan);
  color: #fff;
  box-shadow: 0 0 20px rgba(34, 233, 255, .22);
}
.weather-page /deep/ .el-row[style*="margin-top"] {
  max-width: 640px;
  padding: 12px 18px;
  margin: 12px auto 0 !important;
  background: rgba(12, 18, 32, .78);
  border: 1px solid rgba(34, 233, 255, .18);
  border-radius: 6px;
}
.weather-page /deep/ .el-col[align="left"] {
  color: #e7f7ff;
  font-size: 15px;
  letter-spacing: .06em;
}
</style>