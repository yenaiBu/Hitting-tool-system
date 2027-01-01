<template>
    <div>
        <p>{{ msg }}</p>
        <p><a :href="localUrl">我能跳转</a></p>
        <div><img :src="imgUrl"  style="width:50px"/></div>
        <p class="p1" v-if="ifFlag">我是 v-if</p>
        <p class="p2" v-show="showFlag">我是 v-show</p>
        <table>
            <tr>
                <th>部门id</th>
                <th>部门名称</th>
                <th>部门简写</th>
            </tr>
            <tr v-for="dept in depts" :key="dept.id">
                <td>{{ dept.id }}</td>
                <td>{{ dept.name }}</td>
                <td>{{ dept.sn }}</td>
            </tr>
        </table>
        <div>
            <button @click="show">点我,弹出 data 中的 msg 的内容</button>
            
        </div>
        <div>
            用户名：<input type="text" v-model="user.username" /> <br/>
            密码：<input type="password" v-model="user.password"/> <br/>
            性别：
                女<input type="radio" v-model="user.sex" value="0"/>
                男<input type="radio" v-model="user.sex" value="1"/> <br/>
            城市:
            <select @change="listenerCity" v-model="user.city">
                <option 
                v-for="city in citys" 
                :key="city.value" 
                :value="city.value">{{ city.label }}</option>
            </select> 
        </div>
    </div>
</template>

<script>
export default {
    name:'TestView',
    data(){ // 处理数据
        return {
            msg:'Hello Vue,Hello World',
            localUrl:'http://www.baidu.com',
            imgUrl:'https://img1.baidu.com/it/u=2377815225,1493116872&fm=253&app=138&f=JPEG?w=500&h=500',
            ifFlag:false,
            showFlag:false,
            depts:[
                {
                    id:'1',
                    name:'开发部',
                    sn:'dev',
                },
                {
                    id:'2',
                    name:'测试部',
                    sn:'test',
                },
                {
                    id:'3',
                    name:'产品部',
                    sn:'prod',
                },
                {
                    id:'4',
                    name:'人事部',
                    sn:'hr',
                },
            ],
            citys:[     // 城市信息
                {
                    label:'沈阳',
                    value:'1'
                },
                {
                    label:'大连',
                    value:'2'
                },
                {
                    label:'锦州',
                    value:'3'
                },
            ],
            user:{
                username:'小李',
                password:'123',
                sex:1,
                city:'3',
            }
        }
    },
    methods:{   // 函数区
        show(){     // 单击事件
            // 在 Vue 内。若想使用自己内部的数据需要使用 this. 关键字。
            alert(this.msg);  // alert 弹出对话框
        },
        listenerCity(){     // 内容改变事件
            console.log(this.user);
        },
    }
}
</script>


<style scoped>
    .p1{
        color: pink;
        background-color: yellowgreen;
        font-size: 24px;
    }
</style>