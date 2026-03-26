<?php
/**
 * Copyright ©  All rights reserved.
 * See COPYING.txt for license details.
 */
declare(strict_types=1);

namespace Pinpoint\CarouselManager\Api\Data;

interface SlideSearchResultsInterface extends \Magento\Framework\Api\SearchResultsInterface
{

    /**
     * Get Slide list.
     * @return \Pinpoint\CarouselManager\Api\Data\SlideInterface[]
     */
    public function getItems();

    /**
     * Set name list.
     * @param \Pinpoint\CarouselManager\Api\Data\SlideInterface[] $items
     * @return $this
     */
    public function setItems(array $items);
}

