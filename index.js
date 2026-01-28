 // 控制面板功能
        const toggleControls = document.getElementById('toggleControls');
        const controlsPanel = document.getElementById('controlsPanel');
        const closeControls = document.getElementById('closeControls');
        
        // 显示/隐藏控制面板
        toggleControls.addEventListener('click', function() {
            controlsPanel.style.display = 'block';
            document.body.classList.add('controls-visible');
        });
        
        closeControls.addEventListener('click', function() {
            controlsPanel.style.display = 'none';
            document.body.classList.remove('controls-visible');
        });
        
        // 获取所有图片容器
        const logoContainer = document.getElementById('companyLogoContainer');
        const photoContainer = document.getElementById('employeePhotoContainer');
        const signatureContainer = document.getElementById('signatureContainer');
        const additionalSignatureContainer = document.getElementById('additionalSignatureContainer');
        
        // 获取图片容器内部的img容器
        const logoImgContainer = document.getElementById('logoImgContainer');
        const photoImgContainer = document.getElementById('photoImgContainer');
        const signatureImgContainer = document.getElementById('signatureImgContainer');
        const additionalSignatureImgContainer = document.getElementById('additionalSignatureImgContainer');
        
        // 获取控制输入元素
        const logoWidth = document.getElementById('logoWidth');
        const logoHeight = document.getElementById('logoHeight');
        const photoWidth = document.getElementById('photoWidth');
        const photoHeight = document.getElementById('photoHeight');
        const signatureWidth = document.getElementById('signatureWidth');
        const signatureHeight = document.getElementById('signatureHeight');
        const hoverEffect = document.getElementById('hoverEffect');
        const borderColor = document.getElementById('borderColor');
        const resetControls = document.getElementById('resetControls');
        
        // 更新Logo尺寸
        function updateLogoSize() {
            logoContainer.style.width = `${logoWidth.value}px`;
            logoContainer.style.height = `${logoHeight.value}px`;
        }
        
        // 更新员工照片尺寸
        function updatePhotoSize() {
            // 更新容器内的图片尺寸
            const img = photoImgContainer.querySelector('img');
            if (img) {
                img.style.width = `${photoWidth.value}%`;
                img.style.height = `${photoHeight.value}%`;
            }
        }
        
        // 更新签字图片尺寸
        function updateSignatureSize() {
            // 更新主签字图片
            const img = signatureImgContainer.querySelector('img');
            if (img) {
                img.style.width = `${signatureWidth.value}%`;
                img.style.height = `${signatureHeight.value}%`;
            }
            
            // 更新附加签字图片
            const additionalImg = additionalSignatureImgContainer.querySelector('img');
            if (additionalImg) {
                additionalImg.style.width = `${signatureWidth.value}%`;
                additionalImg.style.height = `${signatureHeight.value}%`;
            }
        }
        
        // 更新悬停效果
        function updateHoverEffect() {
            const scale = hoverEffect.value;
            const imgContainers = document.querySelectorAll('.img-container img');
            
            imgContainers.forEach(img => {
                img.style.transition = 'transform 0.5s ease';
                img.addEventListener('mouseenter', function() {
                    if (scale !== '1') {
                        this.style.transform = `scale(${scale})`;
                    }
                });
                
                img.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                });
            });
        }
        
        // 更新边框颜色
        function updateBorderColor() {
            const color = borderColor.value;
            const containers = [
                logoContainer, 
                photoContainer, 
                signatureContainer, 
                additionalSignatureContainer
            ];
            
            containers.forEach(container => {
                container.style.borderColor = color;
            });
        }
        
        // 重置所有控制
        function resetAllControls() {
            // 重置输入值
            logoWidth.value = 200;
            logoHeight.value = 90;
            photoWidth.value = 100;
            photoHeight.value = 100;
            signatureWidth.value = 100;
            signatureHeight.value = 100;
            hoverEffect.value = '1.03';
            borderColor.value = '#d1d9e6';
            
            // 更新所有效果
            updateLogoSize();
            updatePhotoSize();
            updateSignatureSize();
            updateHoverEffect();
            updateBorderColor();
        }
        
        // 添加事件监听
        logoWidth.addEventListener('input', updateLogoSize);
        logoHeight.addEventListener('input', updateLogoSize);
        photoWidth.addEventListener('input', updatePhotoSize);
        photoHeight.addEventListener('input', updatePhotoSize);
        signatureWidth.addEventListener('input', updateSignatureSize);
        signatureHeight.addEventListener('input', updateSignatureSize);
        hoverEffect.addEventListener('change', updateHoverEffect);
        borderColor.addEventListener('input', updateBorderColor);
        resetControls.addEventListener('click', resetAllControls);
        
        // 模拟添加图片功能（实际使用时删除）
        function simulateAddImage(containerId, imageUrl, altText) {
            const container = document.getElementById(containerId);
            
            // 清空容器
            container.innerHTML = '';
            
            // 创建img元素
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = altText;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'contain';
            
            // 添加到容器
            container.appendChild(img);
            
            // 更新尺寸设置
            if (containerId === 'photoImgContainer') {
                updatePhotoSize();
            } else if (containerId === 'signatureImgContainer' || containerId === 'additionalSignatureImgContainer') {
                updateSignatureSize();
            }
            
            // 应用悬停效果
            updateHoverEffect();
        }
        
        // 初始化
        document.addEventListener('DOMContentLoaded', function() {
            // 初始化所有效果
            updateLogoSize();
            updateBorderColor();
            
            // 演示：模拟添加图片（实际使用时删除）
            console.log('实际使用时，请调用 simulateAddImage 函数并传入真实的图片URL');
            console.log('示例：simulateAddImage("logoImgContainer", "logo.png", "公司Logo")');
            console.log('示例：simulateAddImage("photoImgContainer", "photo.jpg", "员工照片")');
            console.log('示例：simulateAddImage("signatureImgContainer", "signature.png", "员工签字")');
        });
        
        // 点击控制面板外部关闭面板
        document.addEventListener('click', function(event) {
            if (!controlsPanel.contains(event.target) && 
                !toggleControls.contains(event.target) && 
                controlsPanel.style.display === 'block') {
                controlsPanel.style.display = 'none';
                document.body.classList.remove('controls-visible');
            }
        });
