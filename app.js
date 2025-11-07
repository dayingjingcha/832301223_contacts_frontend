// 全局变量：存储联系人数据（模拟后端数据）
let contacts = [];
let currentId = 1; // 用于生成唯一ID

// DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 绑定表单提交事件（添加/编辑联系人）
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
    
    // 绑定重置按钮事件
    document.getElementById('resetBtn').addEventListener('click', resetForm);
    
    // 绑定搜索事件
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleSearch();
    });

    // 初始化页面（模拟从后端加载数据）
    initContacts();
});

// 初始化联系人数据（模拟后端接口返回）
function initContacts() {
    // 模拟一些初始数据
    contacts = [
        { id: currentId++, name: '张三', phone: '13800138000', email: 'zhangsan@example.com' },
        { id: currentId++, name: '李四', phone: '13900139000', email: 'lisi@example.com' }
    ];
    renderContactList(contacts); // 渲染列表
}

// 处理表单提交（添加/编辑）
function handleFormSubmit(e) {
    e.preventDefault(); // 阻止表单默认提交
    
    // 获取表单数据
    const id = document.getElementById('contactId').value;
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    // 简单验证
    if (!name || !phone) {
        alert('姓名和手机号为必填项！');
        return;
    }
    if (!/^1[3-9]\d{9}$/.test(phone)) {
        alert('请输入有效的11位手机号！');
        return;
    }

    if (id) {
        // 编辑现有联系人（模拟PUT请求）
        const index = contacts.findIndex(contact => contact.id == id);
        contacts[index] = { ...contacts[index], name, phone, email };
    } else {
        // 添加新联系人（模拟POST请求）
        contacts.push({ id: currentId++, name, phone, email });
    }

    // 重新渲染列表并重置表单
    renderContactList(contacts);
    resetForm();
    alert(id ? '联系人更新成功！' : '联系人添加成功！');
}

// 渲染联系人列表
function renderContactList(list) {
    const tableBody = document.getElementById('contactList');
    tableBody.innerHTML = ''; // 清空现有内容

    if (list.length === 0) {
        // 无数据时显示空状态
        tableBody.innerHTML = `
            <tr class="empty-row">
                <td colspan="5">暂无匹配的联系人</td>
            </tr>
        `;
        return;
    }

    // 有数据时生成表格行
    list.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email || '-'}</td>
            <td>
                <button class="btn action-btn edit-btn" onclick="editContact(${contact.id})">
                    <i class="bi bi-pencil"></i> 编辑
                </button>
                <button class="btn action-btn delete-btn" onclick="deleteContact(${contact.id})">
                    <i class="bi bi-trash"></i> 删除
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 编辑联系人（回显数据到表单）
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;

    // 回显数据到表单
    document.getElementById('contactId').value = contact.id;
    document.getElementById('name').value = contact.name;
    document.getElementById('phone').value = contact.phone;
    document.getElementById('email').value = contact.email || '';
    document.getElementById('formTitle').textContent = '编辑联系人';

    // 滚动到表单位置
    document.querySelector('.form-card').scrollIntoView({ behavior: 'smooth' });
}

// 删除联系人
function deleteContact(id) {
    if (!confirm('确定要删除该联系人吗？')) return;

    // 过滤掉要删除的联系人（模拟DELETE请求）
    contacts = contacts.filter(contact => contact.id !== id);
    renderContactList(contacts); // 重新渲染列表
}

// 重置表单
function resetForm() {
    document.getElementById('contactForm').reset();
    document.getElementById('contactId').value = '';
    document.getElementById('formTitle').textContent = '添加联系人';
}

// 搜索联系人
function handleSearch() {
    const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!keyword) {
        renderContactList(contacts); // 无关键词时显示全部
        return;
    }

    // 搜索匹配（姓名或手机号包含关键词）
    const filtered = contacts.filter(contact => 
        contact.name.toLowerCase().includes(keyword) || 
        contact.phone.includes(keyword)
    );
    renderContactList(filtered);
}